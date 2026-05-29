"""
vision_backend.py — StrokeCare Link
CV Backend + ML Model Integration (Random Forest)
"""

import cv2
import mediapipe as mp
import numpy as np
import sqlite3
import pickle
import time
import os
from datetime import datetime

# ── CONFIG ────────────────────────────────────────────────
DATASET_ROOT = os.path.join(os.path.dirname(__file__), "dataset", "Exercise")
MODEL_DIR    = os.path.join(os.path.dirname(__file__), "models")
DB_PATH      = os.path.join(os.path.dirname(__file__), "strokecare_history.db")

EXERCISES = {
    "lifting_object":  "1_Lifting an Object",
    "extending_elbow": "2_Extending the Elbow",
    "lifting_wrist":   "3_Lifting the Wrist",
    "opening_hand":    "4_Opening the Hand",
}

EXERCISE_LABELS_ID = {
    "lifting_object":  "Mengangkat Objek",
    "extending_elbow": "Ekstensi Siku",
    "lifting_wrist":   "Angkat Pergelangan Tangan",
    "opening_hand":    "Membuka Tangan",
}

FEATURE_COLS = [
    "angle_elbow", "angle_shoulder_flex", "angle_wrist_ext", "hand_open_ratio",
    "pose_left_shoulder_x", "pose_left_shoulder_y",
    "pose_left_elbow_x",    "pose_left_elbow_y",
    "pose_left_wrist_x",    "pose_left_wrist_y",
    "pose_left_hip_x",      "pose_left_hip_y",
    "hand_left_8_x",  "hand_left_8_y",
    "hand_left_12_x", "hand_left_12_y",
    "hand_left_16_x", "hand_left_16_y",
    "hand_left_20_x", "hand_left_20_y",
    "hand_left_6_x",  "hand_left_6_y",
    "hand_left_10_x", "hand_left_10_y",
    "hand_left_0_x",  "hand_left_0_y",
    "hand_left_9_x",  "hand_left_9_y",
]

# ── ML MODEL LOADER ───────────────────────────────────────

class MLPredictor:
    """Load model + scaler per exercise. Fallback gracefully jika belum ada."""
    def __init__(self, exercise_key: str):
        self.model  = None
        self.scaler = None
        self.available = False
        mp_path = os.path.join(MODEL_DIR, f"model_{exercise_key}.pkl")
        sc_path = os.path.join(MODEL_DIR, f"scaler_{exercise_key}.pkl")
        if os.path.exists(mp_path) and os.path.exists(sc_path):
            try:
                with open(mp_path, "rb") as f: self.model  = pickle.load(f)
                with open(sc_path, "rb") as f: self.scaler = pickle.load(f)
                self.available = True
                print(f"[ML] Model '{exercise_key}' loaded OK")
            except Exception as e:
                print(f"[ML] Gagal load model '{exercise_key}': {e}")
        else:
            print(f"[ML] Model '{exercise_key}' belum ada — gunakan state machine saja")

    def predict(self, features: np.ndarray):
        """Return (label, confidence): label 1=complete, 0=incomplete. confidence 0-1."""
        if not self.available:
            return None, None
        try:
            X = self.scaler.transform(features.reshape(1, -1))
            label = int(self.model.predict(X)[0])
            prob  = self.model.predict_proba(X)[0]
            confidence = float(prob[label])
            return label, confidence
        except Exception:
            return None, None


# ── FEATURE EXTRACTION ────────────────────────────────────

def extract_features(pose_lm, left_hand_lm) -> np.ndarray:
    """Extract feature vector matching FEATURE_COLS from MediaPipe landmarks."""
    feat = {c: 0.0 for c in FEATURE_COLS}

    if pose_lm:
        lm = pose_lm.landmark

        def px(idx): return lm[idx].x, lm[idx].y

        ls = px(11); le = px(13); lw = px(15); lh = px(23)

        def angle_pts(a, b, c):
            a, b, c = np.array(a), np.array(b), np.array(c)
            r = np.arctan2(c[1]-b[1], c[0]-b[0]) - np.arctan2(a[1]-b[1], a[0]-b[0])
            d = abs(np.degrees(r))
            return 360 - d if d > 180 else d

        feat["angle_elbow"]       = angle_pts(ls, le, lw)
        feat["angle_shoulder_flex"] = angle_pts(lh, ls, le)

        # wrist ext: elbow-wrist direction angle
        dx = lw[0] - le[0]; dy = lw[1] - le[1]
        feat["angle_wrist_ext"]   = float(np.degrees(np.arctan2(-dy, dx)))

        feat["pose_left_shoulder_x"] = ls[0]; feat["pose_left_shoulder_y"] = ls[1]
        feat["pose_left_elbow_x"]    = le[0]; feat["pose_left_elbow_y"]    = le[1]
        feat["pose_left_wrist_x"]    = lw[0]; feat["pose_left_wrist_y"]    = lw[1]
        feat["pose_left_hip_x"]      = lh[0]; feat["pose_left_hip_y"]      = lh[1]

    if left_hand_lm:
        hlm = left_hand_lm.landmark
        tips = [8, 12, 16, 20]; pips = [6, 10, 14, 18]
        extended = sum(1 for t, p in zip(tips, pips) if hlm[t].y < hlm[p].y)
        feat["hand_open_ratio"] = extended / 4.0

        for idx in [8, 12, 16, 20, 6, 10, 0, 9]:
            feat[f"hand_left_{idx}_x"] = hlm[idx].x
            feat[f"hand_left_{idx}_y"] = hlm[idx].y

    return np.array([feat[c] for c in FEATURE_COLS], dtype=np.float32)


# ── DATABASE ──────────────────────────────────────────────

def init_db():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS sesi_latihan (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tanggal TEXT, waktu TEXT, jenis_latihan TEXT,
            repetisi INTEGER, target_rep INTEGER, tercapai INTEGER,
            durasi_detik INTEGER, akurasi REAL DEFAULT 0,
            ml_akurasi REAL DEFAULT 0
        )""")
    conn.commit(); conn.close()

def simpan_sesi(jenis_latihan, repetisi, target_rep, durasi_detik,
                akurasi=0.0, ml_akurasi=0.0):
    conn = sqlite3.connect(DB_PATH)
    now  = datetime.now()
    conn.execute("""
        INSERT INTO sesi_latihan
            (tanggal,waktu,jenis_latihan,repetisi,target_rep,tercapai,
             durasi_detik,akurasi,ml_akurasi)
        VALUES (?,?,?,?,?,?,?,?,?)""",
        (now.strftime('%Y-%m-%d'), now.strftime('%H:%M:%S'),
         jenis_latihan, repetisi, target_rep,
         1 if repetisi >= target_rep else 0,
         durasi_detik, round(akurasi, 2), round(ml_akurasi, 2)))
    conn.commit(); conn.close()
    print(f"[DB] {jenis_latihan} | {repetisi}/{target_rep} rep | "
          f"SM:{akurasi:.0f}% ML:{ml_akurasi:.0f}% | {durasi_detik}s")

def ambil_riwayat(limit=20):
    conn = sqlite3.connect(DB_PATH)
    rows = conn.execute(
        "SELECT * FROM sesi_latihan ORDER BY id DESC LIMIT ?", (limit,)
    ).fetchall()
    conn.close()
    return rows


# ── MEDIAPIPE SETUP ───────────────────────────────────────

mp_holistic = mp.solutions.holistic
mp_drawing  = mp.solutions.drawing_utils

holistic = mp_holistic.Holistic(
    model_complexity=1, smooth_landmarks=True,
    enable_segmentation=False,
    min_detection_confidence=0.5, min_tracking_confidence=0.5,
)


# ── HELPER ───────────────────────────────────────────────

def calc_angle(a, b, c):
    a, b, c = np.array(a), np.array(b), np.array(c)
    r = np.arctan2(c[1]-b[1], c[0]-b[0]) - np.arctan2(a[1]-b[1], a[0]-b[0])
    d = abs(np.degrees(r))
    return 360 - d if d > 180 else d

def lm_to_px(lm, w, h):
    return int(lm.x * w), int(lm.y * h)

def count_extended_fingers(hand_lm) -> int:
    """Hitung jumlah jari (telunjuk-kelingking) yang terentang (0-4)."""
    tips = [8, 12, 16, 20]; pips = [6, 10, 14, 18]
    return sum(1 for t, p in zip(tips, pips)
               if hand_lm.landmark[t].y < hand_lm.landmark[p].y)

_ALPHA = 0.35
def smooth_angle(prev, cur):
    return cur if prev == 0 else _ALPHA * cur + (1 - _ALPHA) * prev


# ── EXERCISE DETECTOR (State Machine) ─────────────────────

class ExerciseDetector:
    def __init__(self):
        self.stage = None; self.status = "Incomplete"
        self.stable_count = 0
        self.elbow_angle = 0; self.wrist_angle = 0; self.shoulder_angle = 0
        self.invalid_count = 0

    def reset(self):
        self.stage = None; self.status = "Incomplete"; self.stable_count = 0
        self.invalid_count = 0


def detect_lifting_object(det, pose_lm, w, h):
    lm = pose_lm.landmark
    hip      = lm_to_px(lm[mp_holistic.PoseLandmark.LEFT_HIP], w, h)
    shoulder = lm_to_px(lm[mp_holistic.PoseLandmark.LEFT_SHOULDER], w, h)
    elbow    = lm_to_px(lm[mp_holistic.PoseLandmark.LEFT_ELBOW], w, h)
    det.shoulder_angle = smooth_angle(det.shoulder_angle, calc_angle(hip, shoulder, elbow))
    angle = det.shoulder_angle
    rep = False
    if det.stage is None: det.stage = "down"
    if angle > 70 and det.stage == "down":
        det.stable_count += 1
        if det.stable_count >= 4:
            det.stage = "up"; det.status = "Complete"; det.stable_count = 0; rep = True
    elif angle < 30 and det.stage == "up":
        det.stable_count += 1
        if det.stable_count >= 4:
            det.stage = "down"; det.status = "Incomplete"; det.stable_count = 0
    else:
        det.stable_count = 0
    return rep

def detect_extending_elbow(det, pose_lm, w, h):
    lm = pose_lm.landmark
    s = lm_to_px(lm[mp_holistic.PoseLandmark.LEFT_SHOULDER], w, h)
    e = lm_to_px(lm[mp_holistic.PoseLandmark.LEFT_ELBOW], w, h)
    wr = lm_to_px(lm[mp_holistic.PoseLandmark.LEFT_WRIST], w, h)
    det.elbow_angle = smooth_angle(det.elbow_angle, calc_angle(s, e, wr))
    angle = det.elbow_angle; rep = False
    if angle < 60: det.stage = "rest"; det.status = "Incomplete"; det.stable_count = 0
    if angle > 150 and det.stage == "rest":
        det.stable_count += 1
        if det.stable_count >= 4:
            det.stage = "moved"; det.status = "Complete"; det.stable_count = 0; rep = True
    elif det.stage != "rest": det.stable_count = 0
    return rep

def detect_lifting_wrist(det, pose_lm, w, h):
    lm = pose_lm.landmark
    e  = lm_to_px(lm[mp_holistic.PoseLandmark.LEFT_ELBOW], w, h)
    wr = lm_to_px(lm[mp_holistic.PoseLandmark.LEFT_WRIST], w, h)
    fi = lm_to_px(lm[mp_holistic.PoseLandmark.LEFT_INDEX], w, h)
    det.wrist_angle = smooth_angle(det.wrist_angle, calc_angle(e, wr, fi))
    angle = det.wrist_angle; rep = False
    if angle < 150: det.stage = "flexed"; det.status = "Incomplete"; det.stable_count = 0
    if angle > 170 and det.stage == "flexed":
        det.stable_count += 1
        if det.stable_count >= 4:
            det.stage = "extended"; det.status = "Complete"; det.stable_count = 0; rep = True
    elif det.stage != "flexed": det.stable_count = 0
    return rep

def detect_opening_hand(det, hand_lm, open_ref, close_ref):
    ext_count = count_extended_fingers(hand_lm)
    
    if ext_count >= 3:
        open_ref[0] += 1; close_ref[0] = 0; det.invalid_count = 0
    elif ext_count == 0:
        close_ref[0] += 1; open_ref[0] = 0; det.invalid_count = 0
    else:
        det.invalid_count += 1; open_ref[0] = 0; close_ref[0] = 0

    rep = False
    if det.stage == "rest" and open_ref[0] >= 5:
        det.stage = "moved"; det.status = "Complete"; rep = True
    elif close_ref[0] >= 5:
        det.stage = "rest"; det.status = "Incomplete"
        
    return rep


# ── REHAB SESSION ─────────────────────────────────────────

class RehabSession:
    def __init__(self, exercise_key: str, target_reps: int = 10):
        if exercise_key not in EXERCISES:
            raise ValueError(f"exercise_key tidak valid: {exercise_key}")
        self.exercise_key  = exercise_key
        self.exercise_name = EXERCISE_LABELS_ID[exercise_key]
        self.target_reps   = target_reps
        self.total_sets    = 2
        self.current_set   = 1
        self.det           = ExerciseDetector()
        self.counter       = 0
        self.open_count    = [0]
        self.close_count   = [0]
        self.start_time    = None

        # ML
        self.ml = MLPredictor(exercise_key)
        self.ml_frame_total    = 0
        self.ml_correct_frames = 0
        self.ml_confidence_last = 0.0
        self.ml_feedback_last   = ""

    def _ml_feedback(self, label, confidence):
        """Generate feedback text from ML prediction."""
        if label is None:
            return ""
        if label == 1:  # complete
            if confidence > 0.85:
                return f"[ML] Gerakan SEMPURNA ({confidence*100:.0f}%)"
            else:
                return f"[ML] Gerakan cukup baik ({confidence*100:.0f}%)"
        else:  # incomplete
            if confidence > 0.85:
                return f"[ML] Gerakan KURANG tepat ({confidence*100:.0f}%) - perbaiki posisi"
            else:
                return f"[ML] Gerakan mendekati benar ({confidence*100:.0f}%)"

    def _process(self, results, w, h):
        rep = False
        pose_lm = results.pose_landmarks
        left_hand = results.left_hand_landmarks

        # State machine detection
        if self.exercise_key == "lifting_object" and pose_lm:
            rep = detect_lifting_object(self.det, pose_lm, w, h)
        elif self.exercise_key == "extending_elbow" and pose_lm:
            rep = detect_extending_elbow(self.det, pose_lm, w, h)
        elif self.exercise_key == "lifting_wrist" and pose_lm:
            rep = detect_lifting_wrist(self.det, pose_lm, w, h)
        elif self.exercise_key == "opening_hand" and left_hand:
            rep = detect_opening_hand(self.det, left_hand, self.open_count, self.close_count)

        # ML Prediction
        if pose_lm or left_hand:
            features = extract_features(pose_lm, left_hand)
            ml_label, ml_conf = self.ml.predict(features)
            self.ml_frame_total += 1
            if ml_label is not None:
                self.ml_confidence_last = ml_conf
                self.ml_feedback_last   = self._ml_feedback(ml_label, ml_conf)
                if ml_label == 1:
                    self.ml_correct_frames += 1

        if rep:
            self.counter += 1
        return rep

    def _draw_hud(self, image, elapsed):
        h, w = image.shape[:2]
        bw = 370; bh = 250; x = w - bw - 20; y = 20
        overlay = image.copy()
        cv2.rectangle(overlay, (x, y), (x + bw, y + bh), (20, 20, 20), -1)
        cv2.addWeighted(overlay, 0.82, image, 0.18, 0, image)
        cv2.rectangle(image, (x, y), (x + bw, y + bh), (60, 60, 60), 1)

        def row(label, val, yo, vc=(255,255,255)):
            cv2.putText(image, label, (x+16, y+yo),
                        cv2.FONT_HERSHEY_DUPLEX, 0.6, (180,180,180), 1, cv2.LINE_AA)
            cv2.putText(image, val,   (x+150, y+yo),
                        cv2.FONT_HERSHEY_DUPLEX, 0.6, vc, 1, cv2.LINE_AA)

        ml_acc = (self.ml_correct_frames / self.ml_frame_total * 100
                  if self.ml_frame_total > 0 else 0)
        sm_acc = (self.counter / self.target_reps * 100) if self.target_reps > 0 else 0

        row("Set",       f"{self.current_set}/{self.total_sets}", 35)
        row("Exercise",  self.exercise_name[:22], 62,  (80, 220, 80))
        row("SM Status", self.det.status,         89,
            (80,220,80) if self.det.status=="Complete" else (80,200,240))
        row("Rep",       f"{self.counter}/{self.target_reps}", 116, (255,200,50))
        row("Durasi",    f"{elapsed//60}m {elapsed%60:02d}s", 143)
        row("SM Akurasi",f"{sm_acc:.0f}%", 170, (255,180,60))
        row("ML Akurasi",f"{ml_acc:.0f}%", 197,
            (80,220,80) if ml_acc>=75 else (80,200,240))
        row("ML Conf",   f"{self.ml_confidence_last*100:.0f}%", 224, (200,200,200))

        # ML feedback overlay (bawah layar)
        if self.ml_feedback_last:
            fb_color = (80,220,80) if "SEMPURNA" in self.ml_feedback_last \
                       else (80,200,240) if "cukup" in self.ml_feedback_last \
                       else (80,80,220)
            cv2.rectangle(image, (0, h-45), (w, h), (20,20,20), -1)
            cv2.putText(image, self.ml_feedback_last,
                        (20, h-15), cv2.FONT_HERSHEY_DUPLEX, 0.65,
                        fb_color, 1, cv2.LINE_AA)

    def run(self):
        init_db()
        self.start_time = time.time()
        cap = cv2.VideoCapture(0)
        if not cap.isOpened():
            print("[ERROR] Kamera tidak ditemukan.")
            return

        print(f"\n[StrokeCare] Mulai: {self.exercise_name} | Target: {self.target_reps} rep")
        if self.ml.available:
            print("[ML] Model aktif — prediksi otomatis per frame")
        else:
            print("[ML] Model belum ada, jalankan train_model.py terlebih dahulu")
        print("  Tekan Q untuk berhenti.\n")

        spec_lm   = mp_drawing.DrawingSpec(color=(80,200,80), thickness=2, circle_radius=3)
        spec_conn = mp_drawing.DrawingSpec(color=(50,130,250), thickness=2)

        try:
            while cap.isOpened():
                ret, frame = cap.read()
                if not ret: break

                rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
                rgb.flags.writeable = False
                results = holistic.process(rgb)
                rgb.flags.writeable = True
                image = cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)
                h2, w2 = image.shape[:2]

                if results.pose_landmarks:
                    mp_drawing.draw_landmarks(
                        image, results.pose_landmarks, mp_holistic.POSE_CONNECTIONS,
                        spec_lm, spec_conn)
                if results.left_hand_landmarks:
                    mp_drawing.draw_landmarks(
                        image, results.left_hand_landmarks, mp_holistic.HAND_CONNECTIONS,
                        spec_lm, spec_conn)
                if results.right_hand_landmarks:
                    mp_drawing.draw_landmarks(
                        image, results.right_hand_landmarks, mp_holistic.HAND_CONNECTIONS,
                        spec_lm, spec_conn)

                self._process(results, w2, h2)
                elapsed = int(time.time() - self.start_time)
                self._draw_hud(image, elapsed)

                if self.counter >= self.target_reps:
                    if self.current_set < self.total_sets:
                        self.current_set += 1
                        self.counter = 0
                        self.det.reset()
                        cv2.putText(image, "SET SELESAI!", (w2//2-150, h2//2),
                                    cv2.FONT_HERSHEY_SIMPLEX, 1.5, (50,200,250), 3)
                        cv2.imshow("StrokeCare", image)
                        cv2.waitKey(2000)
                    else:
                        self._draw_complete(image, w2, h2)
                        cv2.imshow("StrokeCare", image)
                        cv2.waitKey(4000)
                        break

                cv2.imshow("StrokeCare", image)
                if cv2.waitKey(10) & 0xFF == ord("q"):
                    break
        finally:
            durasi  = int(time.time() - self.start_time)
            sm_acc  = round(self.counter / max(self.target_reps, 1) * 100)
            ml_acc  = round(self.ml_correct_frames / max(self.ml_frame_total, 1) * 100)
            simpan_sesi(self.exercise_name, self.counter, self.target_reps,
                        durasi, sm_acc, ml_acc)
            cap.release(); cv2.destroyAllWindows(); holistic.close()
            print(f"\n[Selesai] {self.exercise_name}")
            print(f"  Rep: {self.counter}/{self.target_reps} | Durasi: {durasi}s")
            print(f"  SM Akurasi : {sm_acc}%")
            print(f"  ML Akurasi : {ml_acc}% ({self.ml_correct_frames}/{self.ml_frame_total} frame)")

    @staticmethod
    def _draw_complete(image, w, h):
        overlay = image.copy()
        cv2.rectangle(overlay, (0,0), (w,h), (0,0,0), -1)
        cv2.addWeighted(overlay, 0.6, image, 0.4, 0, image)
        cv2.putText(image, "LATIHAN SELESAI!", (w//2-200, h//2-20),
                    cv2.FONT_HERSHEY_SIMPLEX, 1.6, (80,200,80), 3, cv2.LINE_AA)
        cv2.putText(image, "Data tersimpan.", (w//2-100, h//2+40),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.9, (255,255,255), 2, cv2.LINE_AA)


# ── ENTRY POINT ───────────────────────────────────────────

if __name__ == "__main__":
    import sys
    keys = list(EXERCISES.keys())
    print("\n=== StrokeCare Link — CV Backend + ML ===")
    for i, k in enumerate(keys):
        model_ok   = os.path.exists(os.path.join(MODEL_DIR, f"model_{k}.pkl"))
        dataset_ok = os.path.isdir(os.path.join(DATASET_ROOT, EXERCISES[k]))
        status     = f"{'[Model OK]' if model_ok else '[No Model]'} {'[Dataset OK]' if dataset_ok else '[No Dataset]'}"
        print(f"  {i+1}. {EXERCISE_LABELS_ID[k]:<35} {status}")

    try:
        choice = int(input("\nPilih latihan (1-4): ")) - 1
        reps   = int(input("Target repetisi [10]: ") or 10)
    except (ValueError, KeyboardInterrupt):
        print("Dibatalkan."); sys.exit(0)

    if 0 <= choice < len(keys):
        RehabSession(keys[choice], reps).run()
    else:
        print("Pilihan tidak valid.")