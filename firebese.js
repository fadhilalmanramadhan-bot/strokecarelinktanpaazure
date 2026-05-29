/**
 * firebese.js — Firebase Integration Layer
 * StrokeCare Link
 *
 * CARA PAKAI:
 const firebaseConfig = {
  apiKey: "AIzaSyBoOqMGfdAXkzH3h-EDB4Lw6gcWFE17FW4",
  authDomain: "strokecare-link.firebaseapp.com",
  projectId: "strokecare-link",
  storageBucket: "strokecare-link.firebasestorage.app",
  messagingSenderId: "855931602876",
  appId: "1:855931602876:web:593d1faf425a1356f90db9"
};
 * 2. Pastikan SDK sudah di-load di index.html (SEBELUM script ini):
 *    <script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js"></script>
 *    <script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-auth-compat.js"></script>
 *    <script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore-compat.js"></script>
 *    <script src="firebese.js"></script>
 *    <script src="app.js"></script>
 */

// ═══════════════════════════════════════════════
// 1. KONFIGURASI — ganti dengan config kamu
// ═══════════════════════════════════════════════
const firebaseConfig = {
    apiKey: "AIzaSyBoOqMGfdAXkzH3h-EDB4Lw6gcWFE17FW4",
    authDomain: "strokecare-link.firebaseapp.com",
    projectId: "strokecare-link",
    storageBucket: "strokecare-link.firebasestorage.app",
    messagingSenderId: "855931602876",
    appId: "1:855931602876:web:593d1faf425a1356f90db9"
};

// ═══════════════════════════════════════════════
// 2. INISIALISASI
// ═══════════════════════════════════════════════
let _fbApp, _auth, _db;

function fbInit() {
    if (typeof firebase === 'undefined') {
        console.warn('[Firebase] SDK belum dimuat. Cek urutan <script> di index.html.');
        return false;
    }
    if (!firebase.apps.length) {
        _fbApp = firebase.initializeApp(firebaseConfig);
    } else {
        _fbApp = firebase.app();
    }
    _auth = firebase.auth();
    _db = firebase.firestore();
    console.log('[Firebase] Inisialisasi berhasil ✓');
    return true;
}

// ═══════════════════════════════════════════════
// 3. AUTHENTICATION
// ═══════════════════════════════════════════════

/**
 * Daftar akun baru.
 * @param {string} email
 * @param {string} password
 * @param {object} profile - { name, role, whatsapp, gender, dob }
 * @returns {Promise<object>} user object yang bisa disimpan ke state.user
 */
async function fbRegister(email, password, profile) {
    const cred = await _auth.createUserWithEmailAndPassword(email, password);
    const uid = cred.user.uid;

    // JANGAN simpan password ke Firestore
    const userData = {
        name: profile.name,
        email: email,
        role: profile.role,
        whatsapp: profile.whatsapp || '',
        gender: profile.gender || null,
        dob: profile.dob || null,
        age: profile.age || null,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    await _db.collection('users').doc(uid).set(userData);
    return { id: uid, ...userData };
}

/**
 * Login dengan email & password.
 * @returns {Promise<object>} user object
 */
async function fbLogin(email, password) {
    const cred = await _auth.signInWithEmailAndPassword(email, password);
    const uid = cred.user.uid;
    const userDoc = await _db.collection('users').doc(uid).get();

    if (!userDoc.exists) throw new Error('Data profil tidak ditemukan di database.');
    return { id: uid, ...userDoc.data() };
}

/**
 * Logout.
 */
async function fbLogout() {
    await _auth.signOut();
}

/**
 * Dengarkan perubahan status login.
 * @param {function} callback - dipanggil dengan (userObj | null)
 */
function fbOnAuthChanged(callback) {
    _auth.onAuthStateChanged(async (firebaseUser) => {
        if (firebaseUser) {
            try {
                const doc = await _db.collection('users').doc(firebaseUser.uid).get();
                callback(doc.exists ? { id: firebaseUser.uid, ...doc.data() } : null);
            } catch {
                callback(null);
            }
        } else {
            callback(null);
        }
    });
}

/**
 * Update profil user.
 * @param {string} uid
 * @param {object} updates - field yang ingin diubah
 */
async function fbUpdateProfile(uid, updates) {
    await _db.collection('users').doc(uid).update(updates);
}

// ═══════════════════════════════════════════════
// 4. SESSIONS (Riwayat Latihan)
// ═══════════════════════════════════════════════

/**
 * Simpan sesi latihan selesai.
 * @param {string} patientId
 * @param {object} session - { exerciseType, score, date, time, reps, targetReps, duration }
 */
async function fbSaveSession(patientId, session) {
    await _db.collection('sessions').add({
        patientId,
        ...session,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
}

/**
 * Ambil semua sesi milik pasien tertentu.
 * @param {string} patientId
 * @returns {Promise<Array>}
 */
async function fbGetSessions(patientId) {
    const snap = await _db.collection('sessions')
        .where('patientId', '==', patientId)
        .get();
    const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    // Sort descending by createdAt
    return data.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
}

// ═══════════════════════════════════════════════
// 5. SCHEDULES (Jadwal Latihan)
// ═══════════════════════════════════════════════

/**
 * Tambah jadwal latihan.
 * @param {string} patientId
 * @param {object} schedule - { day, time, exerciseType, duration, createdByDoctor }
 */
async function fbAddSchedule(patientId, schedule) {
    const ref = await _db.collection('schedules').add({
        patientId,
        ...schedule,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return ref.id;
}

/**
 * Ambil semua jadwal milik pasien.
 * @param {string} patientId
 */
async function fbGetSchedules(patientId) {
    const snap = await _db.collection('schedules')
        .where('patientId', '==', patientId)
        .get();
    const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    // Sort ascending by createdAt
    return data.sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
}

/**
 * Hapus jadwal berdasarkan id.
 * @param {string} scheduleId
 */
async function fbDeleteSchedule(scheduleId) {
    await _db.collection('schedules').doc(scheduleId).delete();
}

// ═══════════════════════════════════════════════
// 6. FEEDBACKS (Catatan dari Dokter)
// ═══════════════════════════════════════════════

/**
 * Tambah feedback dari dokter ke pasien.
 * @param {string} patientId
 * @param {string} text
 */
async function fbAddFeedback(patientId, text) {
    const now = new Date();
    // Gunakan tanggal lokal (bukan UTC) agar sesuai timezone WIB
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const localDate = `${yyyy}-${mm}-${dd}`;
    await _db.collection('feedbacks').add({
        patientId,
        text,
        date: localDate,
        time: now.toTimeString().slice(0, 5),
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
}

/**
 * Ambil feedback untuk pasien tertentu.
 * @param {string} patientId
 */
async function fbGetFeedbacks(patientId) {
    const snap = await _db.collection('feedbacks')
        .where('patientId', '==', patientId)
        .get();
    const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    // Sort descending by createdAt
    return data.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
}

// ═══════════════════════════════════════════════
// 7. DOCTOR — Ambil semua pasien
// ═══════════════════════════════════════════════

/**
 * Ambil semua user dengan role pasien.
 */
async function fbGetAllPatients() {
    const snap = await _db.collection('users')
        .where('role', 'in', ['Pasien', 'Patient', 'patient'])
        .get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ═══════════════════════════════════════════════
// 8. AUTO-INIT saat DOM siap
// ═══════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    fbInit();
});