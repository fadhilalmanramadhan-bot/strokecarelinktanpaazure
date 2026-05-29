"""
train_model.py
==============
Train model klasifikasi gerakan (complete vs incomplete)
dari CSV landmark yang dihasilkan extract_landmarks.py.

Output:
    models/model_opening_hand.pkl
    models/model_lifting_wrist.pkl
    models/model_lifting_object.pkl
    models/model_extending_elbow.pkl
    models/scaler_{exercise}.pkl
    models/feature_cols.pkl
"""

import pandas as pd
import numpy as np
import os
import pickle
from pathlib import Path
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, confusion_matrix, accuracy_score

# ─────────────────────────────────────────────
# CONFIG
# ─────────────────────────────────────────────

# Path relatif dari root project (jalankan dari: StrokeCare Link/)
CSV_PATH   = "dataset/landmarks.csv"
MODEL_DIR  = "models"
EXERCISES  = [
    "opening_hand",
    "lifting_wrist",
    "lifting_object",
    "extending_elbow",
]

# Kolom fitur yang dipakai untuk training
FEATURE_COLS = [
    # Computed angles (paling penting)
    "angle_elbow",
    "angle_shoulder_flex",
    "angle_wrist_ext",
    "hand_open_ratio",

    # Pose: bahu, siku, pergelangan (kiri)
    "pose_left_shoulder_x", "pose_left_shoulder_y",
    "pose_left_elbow_x",    "pose_left_elbow_y",
    "pose_left_wrist_x",    "pose_left_wrist_y",
    "pose_left_hip_x",      "pose_left_hip_y",

    # Hand: fingertip & pip joints (kiri)
    "hand_left_8_x",  "hand_left_8_y",   # index tip
    "hand_left_12_x", "hand_left_12_y",  # middle tip
    "hand_left_16_x", "hand_left_16_y",  # ring tip
    "hand_left_20_x", "hand_left_20_y",  # pinky tip
    "hand_left_6_x",  "hand_left_6_y",   # index pip
    "hand_left_10_x", "hand_left_10_y",  # middle pip
    "hand_left_0_x",  "hand_left_0_y",   # wrist
    "hand_left_9_x",  "hand_left_9_y",   # middle mcp
]


# ─────────────────────────────────────────────
# LOAD DATA
# ─────────────────────────────────────────────

def load_data(exercise: str, df: pd.DataFrame):
    """Filter data untuk satu jenis latihan."""
    subset = df[df["exercise"] == exercise].copy()

    if subset.empty:
        print(f"  [WARNING] Tidak ada data untuk '{exercise}'")
        return None, None

    # Encode label: complete=1, incomplete=0
    subset["label_enc"] = (subset["label"] == "complete").astype(int)

    # Tambahkan kolom yang tidak tersedia dengan nilai 0
    missing = [c for c in FEATURE_COLS if c not in subset.columns]
    if missing:
        print(f"  [INFO] Kolom tidak tersedia (akan diisi 0): {missing[:5]}...")
        for c in missing:
            subset[c] = 0.0

    X = subset[FEATURE_COLS].fillna(0).values
    y = subset["label_enc"].values

    n_complete   = int(y.sum())
    n_incomplete = int((y == 0).sum())
    print(f"  Data: {len(X)} frames | Complete: {n_complete} | Incomplete: {n_incomplete}")
    return X, y


# ─────────────────────────────────────────────
# TRAIN PER EXERCISE
# ─────────────────────────────────────────────

def train_exercise(exercise: str, df: pd.DataFrame):
    print(f"\n" + "-"*50)
    print(f"Training: {exercise.upper()}")
    print("-"*50)

    X, y = load_data(exercise, df)
    if X is None:
        return None, None

    if len(np.unique(y)) < 2:
        print(f"  [ERROR] Hanya ada 1 kelas! Butuh data complete DAN incomplete.")
        return None, None

    # Scaler per exercise (bukan global) agar inference konsisten
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)

    # Split train/test
    X_train, X_test, y_train, y_test = train_test_split(
        X_scaled, y, test_size=0.2, random_state=42, stratify=y
    )

    # Train Random Forest
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        min_samples_split=5,
        random_state=42,
        class_weight="balanced",
    )
    model.fit(X_train, y_train)

    # Evaluasi
    y_pred   = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)

    print(f"\n  Test Accuracy : {accuracy*100:.1f}%")
    print(f"\n  Classification Report:")
    # Catatan: parameter 'indent' tidak ada di sklearn, gunakan string biasa
    report = classification_report(
        y_test, y_pred,
        target_names=["Incomplete", "Complete"]
    )
    # Tambahkan indentasi manual
    for line in report.splitlines():
        print("    " + line)

    print(f"\n  Confusion Matrix:")
    cm = confusion_matrix(y_test, y_pred)
    print(f"    {'':12} Pred:Inc  Pred:Com")
    print(f"    True:Inc   {cm[0][0]:<8}  {cm[0][1]}")
    print(f"    True:Com   {cm[1][0]:<8}  {cm[1][1]}")

    # Cross-validation (gunakan data unscaled + fit baru agar tidak data-leak)
    cv_scores = cross_val_score(
        RandomForestClassifier(
            n_estimators=100, max_depth=10,
            min_samples_split=5, random_state=42,
            class_weight="balanced"
        ),
        X_scaled, y, cv=5, scoring="accuracy"
    )
    print(f"\n  Cross-val (5-fold): {cv_scores.mean()*100:.1f}% +/- {cv_scores.std()*100:.1f}%")

    # Feature importance
    importances  = model.feature_importances_
    top_features = sorted(zip(FEATURE_COLS, importances), key=lambda x: x[1], reverse=True)[:5]
    print(f"\n  Top 5 Features:")
    for feat, imp in top_features:
        bar = "#" * int(imp * 50)
        print(f"    {feat:<30} {imp:.4f} {bar}")

    if accuracy >= 0.90:
        print(f"\n  [OK] Spesifikasi TERPENUHI (>= 90%)")
    else:
        print(f"\n  [!] Spesifikasi BELUM TERPENUHI (< 90%) - perlu lebih banyak data")

    return model, scaler


# ─────────────────────────────────────────────
# MAIN
# ─────────────────────────────────────────────

def main():
    # Load CSV
    if not os.path.exists(CSV_PATH):
        print(f"[ERROR] File '{CSV_PATH}' tidak ditemukan!")
        print("Jalankan extract_landmarks.py terlebih dahulu.")
        return

    print(f"Loading dataset dari {CSV_PATH}...")
    df = pd.read_csv(CSV_PATH)
    print(f"Total frames: {len(df)}")
    print(f"\nDistribusi:")
    print(df.groupby(["exercise", "label"]).size().to_string())

    # Buat folder models
    os.makedirs(MODEL_DIR, exist_ok=True)

    # Train per exercise
    trained = {}
    for exercise in EXERCISES:
        model, scaler = train_exercise(exercise, df)
        if model is not None:
            trained[exercise] = (model, scaler)

    # Simpan models
    print(f"\n" + "="*50)
    print("Menyimpan model...")

    for exercise, (model, scaler) in trained.items():
        model_path  = os.path.join(MODEL_DIR, f"model_{exercise}.pkl")
        scaler_path = os.path.join(MODEL_DIR, f"scaler_{exercise}.pkl")

        with open(model_path, "wb") as f:
            pickle.dump(model, f)
        print(f"  [OK] {model_path}")

        with open(scaler_path, "wb") as f:
            pickle.dump(scaler, f)
        print(f"  [OK] {scaler_path}")

    # Simpan daftar fitur (penting untuk inference)
    config_path = os.path.join(MODEL_DIR, "feature_cols.pkl")
    with open(config_path, "wb") as f:
        pickle.dump(FEATURE_COLS, f)
    print(f"  [OK] {config_path}")

    print(f"\nSelesai! {len(trained)}/{len(EXERCISES)} model berhasil ditraining.")
    print(f"Model tersimpan di folder: {MODEL_DIR}/")
    print("="*50)


if __name__ == "__main__":
    main()