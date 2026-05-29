// Wipe local storage ONCE upon reload
if (!localStorage.getItem('wiped_mock_data_v3')) {
  localStorage.clear();
  localStorage.setItem('wiped_mock_data_v3', 'true');
}

/* ===== SVG ICONS ===== */
const SVG_ATTR = 'width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const icons = {
  barChart: `<svg ${SVG_ATTR}><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>`,
  trendUp: `<svg ${SVG_ATTR}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  trendDown: `<svg ${SVG_ATTR}><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>`,
  clock: `<svg ${SVG_ATTR}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  calendar: `<svg ${SVG_ATTR}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  checkCircle: `<svg ${SVG_ATTR}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  alertTri: `<svg ${SVG_ATTR}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  xCircle: `<svg ${SVG_ATTR}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
  info: `<svg ${SVG_ATTR}><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  bell: `<svg ${SVG_ATTR}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  mail: `<svg ${SVG_ATTR}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  heart: `<svg ${SVG_ATTR}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  trash: `<svg ${SVG_ATTR} style="color:#ef4444;"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  msgSquare: `<svg ${SVG_ATTR}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  target: `<svg ${SVG_ATTR}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  play: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" style="vertical-align:middle;margin-right:6px;"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  pause: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:6px;"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`,
  rotateCcw: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:6px;"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>`,
  save: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:4px;"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:4px;"><polyline points="20 6 9 17 4 12"/></svg>`,
  arrowRight: `<svg ${SVG_ATTR}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  whatsapp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l2.28-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  user: `<svg ${SVG_ATTR}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
};

/* ===== STATE (AppContext) ===== */
const state = {
  user: null,
  sessions: [],       // data nyata dari sesi latihan
  schedules: [],      // jadwal yang ditambahkan user
  notifications: [],  // notifikasi dari sistem
  patients: [],       // pasien yang terdaftar di localStorage
};

// Monitoring intervals
let monTimerInterval = null;
let monFeedbackInterval = null;
let monTimer = 0;
let monMovements = 0;
let monCorrect = 0;
let monWrong = 0;   // counter gerakan salah / tidak sempurna
let monActive = false;
let monPaused = false;
let monStream = null;

// Profile edit state
let profileEditing = false;

/* ===== ROUTER ===== */
function navigate(page) {
  const pages = ['landing', 'login', 'register', 'app', 'doctor', 'notfound'];
  pages.forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.classList.add('hidden');
  });

  const target = document.getElementById('page-' + page);
  if (target) target.classList.remove('hidden');

  if (page === 'app') {
    showSection('dashboard');
  }

  if (page === 'landing') {
    const banner = document.getElementById('cookie-banner');
    if (banner) {
      banner.classList.remove('hidden');
    }
  }
}

function showSection(name) {
  const sections = ['dashboard', 'profile', 'schedule', 'monitoring', 'feedback', 'reports', 'notifications'];
  sections.forEach(s => {
    const el = document.getElementById('section-' + s);
    if (el) el.classList.add('hidden');
  });

  const target = document.getElementById('section-' + name);
  if (target) target.classList.remove('hidden');

  // Update active nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.path === name) item.classList.add('active');
  });

  // Render section content
  if (name === 'dashboard') renderDashboard();
  if (name === 'schedule') renderSchedule();
  if (name === 'feedback') renderFeedback();
  if (name === 'reports') renderReports();
  if (name === 'notifications') renderNotifications();
  if (name === 'profile') renderProfile();
}



/* ===== AUTH ===== */
async function handleLogin() {
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const role = document.getElementById('login-role').value;

  if (!email || !password) {
    toast('Harap isi email dan password', 'warning');
    return;
  }

  try {
    const user = await fbLogin(email, password);

    // Pastikan role sesuai
    if (user.role !== role) {
      toast('Role akun tidak sesuai', 'error');
      await fbLogout();
      return;
    }

    state.user = user;

    if (role === 'patient') {
      await loadUserData();
      navigate('app');
    } else {
      navigate('doctor');
      renderDoctorDashboard();
    }
  } catch (err) {
    console.error('[Login]', err);
    toast('Email atau password salah', 'error');
  }
}

async function loadUserData() {
  if (!state.user || state.user.role !== 'patient') return;

  try {
    state.sessions = await fbGetSessions(state.user.id);
    state.schedules = await fbGetSchedules(state.user.id);
    state.feedbacks = await fbGetFeedbacks(state.user.id);
  } catch (err) {
    console.warn('[loadUserData] Firestore error, fallback ke localStorage:', err);
    // Fallback ke localStorage jika offline / belum ada data
    const allSessions = JSON.parse(localStorage.getItem('strokecareSessions') || '[]');
    const allSchedules = JSON.parse(localStorage.getItem('strokecareSchedules') || '[]');
    const allFeedbacks = JSON.parse(localStorage.getItem('strokecareFeedbacks') || '[]');
    state.sessions = allSessions.filter(s => !s.patientId || s.patientId === state.user.id);
    state.schedules = allSchedules.filter(s => s.patientId === state.user.id);
    state.feedbacks = allFeedbacks.filter(s => s.patientId === state.user.id);
  }
}

function calculateAge(dobString) {
  if (!dobString) return 0;
  const today = new Date();
  const birthDate = new Date(dobString);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

function formatDateID(dateString) {
  if (!dateString) return '';
  const parts = dateString.split('-');
  if (parts.length !== 3) return dateString;
  return `${parseInt(parts[2])}/${parseInt(parts[1])}/${parts[0]}`;
}

async function handleRegister() {
  const name = document.getElementById('reg-name').value.trim();
  let dob = document.getElementById('reg-dob').value;
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const role = document.getElementById('reg-role').value;
  const whatsapp = document.getElementById('reg-whatsapp').value.trim();
  const gender = document.getElementById('reg-gender') ? document.getElementById('reg-gender').value : '';

  // Validasi
  if (!name || !email || !password || !whatsapp || (role === 'patient' && (!dob || !gender))) {
    toast('Harap isi semua field yang wajib', 'warning');
    return;
  }

  let age = null;
  if (role === 'patient') {
    age = calculateAge(dob);
  } else {
    dob = null;
  }


  try {
    toast('Mendaftarkan akun...', 'success');
    const newUser = await fbRegister(email, password, {
      name,
      role,
      whatsapp,
      gender: role === 'patient' ? gender : null,
      dob: role === 'patient' ? dob : null,
      age: role === 'patient' ? age : null,
      faceId: null,
      faceImage: null,
    });

    // SIMPAN KE LOCALSTORAGE SEBAGAI FALLBACK (Jika terjadi Firebase Permission Denied saat membaca)
    const localUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    localUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(localUsers));


    navigate('login');
    toast('Akun berhasil dibuat! Silakan login', 'success');
  } catch (err) {
    console.error('[Register]', err);
    if (err.code === 'auth/email-already-in-use') {
      toast('Email sudah terdaftar, silakan login', 'warning');
    } else if (err.code === 'auth/weak-password') {
      toast('Password minimal 6 karakter', 'warning');
    } else {
      toast('Gagal mendaftar: ' + (err.message || err), 'error');
    }
  }
}

async function handleLogout() {
  // 1. Bersihkan state terlebih dahulu
  state.user = null;
  state.sessions = [];
  state.schedules = [];
  state.notifications = [];
  state.feedbacks = [];

  // 2. Hentikan monitoring (jika sedang aktif)
  try { stopMonitoring(); } catch (_) { }

  // 3. Firebase sign-out
  try { await fbLogout(); } catch (_) { }

  // 4. Navigasi ke halaman landing
  navigate('landing');
  toast('Berhasil keluar', 'success');
}

/* ===== TOAST ===== */
function toast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

/* ===== DASHBOARD ===== */

/**
 * Navigasi ke monitoring dan set jenis latihan sesuai jadwal yang dipilih.
 * Dipanggil saat user mengklik jadwal mendatang di dashboard.
 */
function startScheduleExercise(exerciseType) {
  showSection('monitoring');
  // Set dropdown latihan ke exerciseType yang dipilih
  const select = document.getElementById('mon-exercise-type');
  if (select) {
    select.value = exerciseType;
    handleExerciseChange(exerciseType);
  }
}

/**
 * Tandai jadwal sebagai sudah selesai hari ini.
 * Disimpan di localStorage agar persisten sampai hari berikutnya.
 */
/**
 * Ambil tanggal lokal (bukan UTC) dalam format YYYY-MM-DD.
 * Penting untuk timezone WIB (UTC+7) agar tidak salah hari.
 */
function getLocalDateString() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function markScheduleCompleted(scheduleId) {
  const today = getLocalDateString();
  const key = 'scheduleCompleted_' + today;
  const completed = JSON.parse(localStorage.getItem(key) || '[]');
  if (!completed.includes(scheduleId)) {
    completed.push(scheduleId);
    localStorage.setItem(key, JSON.stringify(completed));
  }
}

/**
 * Cek apakah jadwal sudah diselesaikan hari ini.
 */
function isScheduleCompletedToday(scheduleId) {
  const today = getLocalDateString();
  const key = 'scheduleCompleted_' + today;
  const completed = JSON.parse(localStorage.getItem(key) || '[]');
  return completed.includes(scheduleId);
}

/**
 * Jadwal aktif yang sedang dituju dari dashboard (untuk ditandai selesai setelah monitoring).
 */
let activeScheduleId = null;

function renderDashboard() {
  const user = state.user;
  if (!user) return;

  document.getElementById('sidebar-username').textContent = user.name;
  document.getElementById('sidebar-role').textContent = user.role === 'patient' ? 'Pasien' : (user.role === 'doctor' ? 'Dokter' : user.role);

  document.getElementById('dashboard-welcome').textContent = 'Selamat datang kembali, ' + user.name + '!';

  const sessions = state.sessions;
  const todayDate = getLocalDateString();
  const todaySessions = sessions.filter(s => s.date === todayDate);
  const avgScore = sessions.length > 0
    ? Math.round(sessions.reduce((acc, s) => acc + s.score, 0) / sessions.length)
    : 0;
  const totalExercises = sessions.length;

  document.getElementById('dashboard-stats').innerHTML = `
    <div class="stat-card">
      <div class="stat-card-header"><span class="stat-card-title">Total Latihan</span><span class="stat-card-icon">${icons.barChart}</span></div>
      <div class="stat-card-value">${totalExercises}</div>
      <div class="stat-card-sub">Sesi latihan selesai</div>
    </div>
    <div class="stat-card">
      <div class="stat-card-header"><span class="stat-card-title">Rata-rata Skor</span><span class="stat-card-icon">${icons.trendUp}</span></div>
      <div class="stat-card-value">${avgScore}%</div>
      <div class="progress-bar mt-2"><div class="progress-fill" style="width:${avgScore}%"></div></div>
    </div>
    <div class="stat-card">
      <div class="stat-card-header"><span class="stat-card-title">Latihan Hari Ini</span><span class="stat-card-icon">${icons.clock}</span></div>
      <div class="stat-card-value">${todaySessions.length}</div>
      <div class="stat-card-sub">Sesi diselesaikan</div>
    </div>
    <div class="stat-card">
      <div class="stat-card-header"><span class="stat-card-title">Jadwal Aktif</span><span class="stat-card-icon">${icons.calendar}</span></div>
      <div class="stat-card-value">${state.schedules.length}</div>
      <div class="stat-card-sub">Program latihan</div>
    </div>
  `;

  // Schedules list — filter yang belum selesai hari ini
  const allSchedList = state.schedules.slice(0, 5);
  const pendingSchedList = allSchedList.filter(s => !isScheduleCompletedToday(s.id));

  document.getElementById('dashboard-schedules-list').innerHTML = pendingSchedList.length > 0
    ? pendingSchedList.map(s => {
        const done = isScheduleCompletedToday(s.id);
        return `
        <div
          onclick="activeScheduleId = '${s.id}'; startScheduleExercise('${s.exerciseType}')"
          style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:#f0f9ff;border:1.5px solid #bae6fd;border-radius:10px;margin-bottom:8px;cursor:pointer;transition:box-shadow 0.18s,transform 0.15s;"
          onmouseover="this.style.boxShadow='0 4px 16px rgba(59,130,246,0.15)';this.style.transform='translateY(-1px)'"
          onmouseout="this.style.boxShadow='none';this.style.transform='translateY(0)'"
          title="Klik untuk mulai latihan: ${s.exerciseType}"
        >
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:36px;height:36px;border-radius:50%;background:#dbeafe;display:flex;align-items:center;justify-content:center;">${icons.calendar}</div>
            <div>
              <p style="font-size:14px;font-weight:600;color:#0f172a;">${s.exerciseType}</p>
              <p style="font-size:12px;color:#64748b;">${s.day}, ${s.time} (${s.duration} menit)</p>
            </div>
          </div>
          <div style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
            <span class="badge-role">${s.day}</span>
            ${s.createdByDoctor ? '<span class="badge-role" style="background:#dbeafe;color:#1e40af;border-color:#bfdbfe;font-size:10px;padding:2px 6px;">Dari Dokter</span>' : ''}
            <span style="font-size:11px;font-weight:600;color:#92400e;background:#fef3c7;border:1px solid #fde68a;border-radius:4px;padding:2px 8px;">Belum Selesai</span>
          </div>
        </div>
        `;
      }).join('') + `<button class="btn-outline w-full mt-2" onclick="showSection('schedule')">Lihat Semua Jadwal</button>`
    : `<div style="text-align:center;padding:20px 0;">
         <div style="margin-bottom:8px;color:#22c55e;">${icons.checkCircle}</div>
         <p style="font-size:14px;font-weight:600;color:#22c55e;margin-bottom:4px;">Semua latihan hari ini selesai</p>
         <p style="font-size:12px;color:#64748b;">Jadwal hari ini sudah terpenuhi.</p>
       </div>
       <button class="btn-outline w-full mt-2" onclick="showSection('schedule')">Lihat Semua Jadwal</button>`;

  // Notifications list
  const notifList = state.notifications.slice(0, 3);
  const notifIcons = { success: icons.checkCircle, reminder: icons.clock, warning: icons.alertTri, info: icons.info };
  document.getElementById('dashboard-notifs-list').innerHTML = notifList.length > 0
    ? notifList.map(n => `
        <div style="display:flex;align-items:flex-start;gap:10px;padding:12px;border-radius:8px;background:${n.read ? '#f8fafc' : '#eff6ff'};margin-bottom:8px;">
          <span>${notifIcons[n.type] || icons.bell}</span>
          <div>
            <p style="font-size:13px;font-weight:500;">${n.title}</p>
            <p style="font-size:12px;color:#64748b;">${n.message}</p>
            <p style="font-size:11px;color:#94a3b8;">${n.time}</p>
          </div>
        </div>
      `).join('') + `<button class="btn-outline w-full mt-2" onclick="showSection('notifications')">Lihat Semua Notifikasi</button>`
    : '<p style="font-size:13px;color:#64748b;">Tidak ada notifikasi</p>';

  // Sessions list
  document.getElementById('dashboard-sessions-list').innerHTML = sessions.slice(0, 5).map(s => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:8px;">
      <div style="flex:1;">
        <p style="font-size:14px;font-weight:500;">${s.exerciseType}</p>
        <p style="font-size:12px;color:#64748b;">${s.date} - ${s.time}</p>
        <p style="font-size:11px;color:#94a3b8;margin-top:3px;">${s.feedback}</p>
      </div>
      <div style="text-align:right;">
        <p style="font-size:26px;font-weight:700;">${s.score}%</p>
        <p style="font-size:11px;color:#64748b;">${s.correctMovements}/${s.totalMovements} benar</p>
      </div>
    </div>
  `).join('') + `<button class="btn-outline w-full mt-2" onclick="showSection('feedback')">Lihat Semua Feedback</button>`;

  updateNotifBadge();
}

function updateNotifBadge() {
  const unread = state.notifications.filter(n => !n.read).length;
  const badge = document.getElementById('notif-badge');
  if (badge) {
    if (unread > 0) {
      badge.textContent = unread;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }
}

/* ===== PROFILE ===== */
function renderProfile() {
  const user = state.user;
  if (!user) return;

  document.getElementById('profile-name-display').textContent = user.name;
  document.getElementById('profile-role-display').textContent = user.role === 'patient' ? 'Pasien' : (user.role === 'doctor' ? 'Dokter' : user.role);
  document.getElementById('profile-name-input').value = user.name;
  document.getElementById('profile-email-input').value = user.email;
  document.getElementById('profile-whatsapp-input').value = user.whatsapp || '';
  if (document.getElementById('profile-gender-input')) {
    document.getElementById('profile-gender-input').value = user.gender || '';
    if (user.role !== 'patient') {
      document.getElementById('profile-gender-group').style.display = 'none';
    } else {
      document.getElementById('profile-gender-group').style.display = 'block';
    }
  }
  document.getElementById('profile-dob-input').value = user.dob || '';
  document.getElementById('profile-age-input').value = user.age || '';

  document.getElementById('profile-info-list').innerHTML = `
    <div class="profile-info-row">${icons.mail} <span>${user.email}</span></div>
    <div class="profile-info-row">${icons.whatsapp} <span>${user.whatsapp || '-'}</span></div>
    ${user.gender ? `<div class="profile-info-row">${icons.user} <span>Jenis Kelamin: ${user.gender}</span></div>` : ''}
    ${user.dob ? `<div class="profile-info-row">${icons.calendar} <span>Tanggal lahir: ${formatDateID(user.dob)}</span></div>` : ''}
    ${user.age ? `<div class="profile-info-row">${icons.info} <span>Usia: ${user.age} tahun</span></div>` : ''}
  `;

  profileEditing = false;
  setProfileEditing(false);
}

function setProfileEditing(editing) {
  ['profile-name-input', 'profile-whatsapp-input', 'profile-gender-input', 'profile-dob-input'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.disabled = !editing;
  });

  const btnGroup = document.getElementById('profile-btn-group');
  if (editing) {
    btnGroup.innerHTML = `
      <button class="btn-primary" onclick="saveProfile()">${icons.save}Simpan Perubahan</button>
      <button class="btn-outline" onclick="cancelEditProfile()">Batal</button>
    `;
    document.getElementById('profile-edit-subtitle').textContent = 'Edit informasi data pasien';
  } else {
    btnGroup.innerHTML = `<button class="btn-primary" onclick="toggleEditProfile()">Edit Profil</button>`;
    document.getElementById('profile-edit-subtitle').textContent = 'Informasi lengkap pasien';
  }
}

function toggleEditProfile() {
  profileEditing = true;
  setProfileEditing(true);
}

function saveProfile() {
  const name = document.getElementById('profile-name-input').value;
  const whatsapp = document.getElementById('profile-whatsapp-input').value;
  const gender = document.getElementById('profile-gender-input') ? document.getElementById('profile-gender-input').value : '';
  const dob = document.getElementById('profile-dob-input').value;
  const age = calculateAge(dob);

  state.user = { ...state.user, name, whatsapp, dob, age };
  if (state.user.role === 'patient') {
    state.user.gender = gender;
  }


  // Simpan perubahan ke localStorage
  localStorage.setItem('user', JSON.stringify(state.user));
  let users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
  users = users.map(u => u.id === state.user.id ? state.user : u);
  localStorage.setItem('registeredUsers', JSON.stringify(users));
  renderProfile();
  toast('Profil berhasil diperbarui', 'success');
}

function cancelEditProfile() {
  profileEditing = false;
  renderProfile();
}

/* ===== SCHEDULE ===== */
function renderSchedule() {
  const list = document.getElementById('schedule-list');

  // Filter jadwal yang belum selesai hari ini
  const pendingSchedules = state.schedules.filter(s => !isScheduleCompletedToday(s.id));

  if (state.schedules.length === 0) {
    list.innerHTML = `
      <div class="card" style="grid-column:1/-1;">
        <div class="card-content text-center" style="padding:40px;">
          <div style="margin-bottom:12px;color:#94a3b8;">${icons.calendar}</div>
          <p style="color:#64748b;margin-bottom:16px;">Belum ada jadwal latihan dari Dokter</p>
        </div>
      </div>
    `;
    return;
  }

  if (pendingSchedules.length === 0) {
    // Semua jadwal sudah selesai hari ini
    list.innerHTML = `
      <div class="card" style="grid-column:1/-1;">
        <div class="card-content text-center" style="padding:40px;">
          <div style="margin-bottom:12px;color:#22c55e;">${icons.checkCircle}</div>
          <p style="font-size:15px;font-weight:600;color:#22c55e;margin-bottom:6px;">Semua latihan hari ini selesai!</p>
          <p style="font-size:13px;color:#64748b;">Jadwal akan muncul kembali besok. Tetap semangat! 💪</p>
        </div>
      </div>
    `;
    return;
  }

  list.innerHTML = pendingSchedules.map(s => `
    <div class="schedule-card">
      <div class="schedule-card-top">
        <span class="schedule-title">${s.exerciseType}</span>
        <button style="background:none;border:none;cursor:pointer;" onclick="removeSchedule('${s.id}')">${icons.trash}</button>
      </div>
      <p style="font-size:12px;color:#64748b;margin-bottom:10px;">Program latihan terjadwal</p>
      <div class="schedule-row">${icons.calendar} <span>${s.day}</span></div>
      <div class="schedule-row">${icons.clock} <span>${s.time} (${s.duration} menit)</span></div>
      <div style="text-align:center;margin-top:10px;">
        <span class="badge-role">Aktif</span>
        ${s.createdByDoctor ? '<span class="badge-role" style="background:#dbeafe;color:#1e40af;border-color:#bfdbfe;margin-left:8px;">Dari Dokter</span>' : ''}
      </div>
    </div>
  `).join('');
}

function openScheduleModal() {
  document.getElementById('modal-schedule').classList.remove('hidden');
}

function closeScheduleModal() {
  document.getElementById('modal-schedule').classList.add('hidden');
}

function handleAddSchedule() {
  if (!state.user) return;
  const sched = {
    id: 'schedule' + Date.now(),
    patientId: state.user.id,
    day: document.getElementById('sched-day').value,
    time: document.getElementById('sched-time').value,
    exerciseType: document.getElementById('sched-exercise').value,
    duration: parseInt(document.getElementById('sched-duration').value),
    createdByDoctor: false
  };
  state.schedules.push(sched);

  // Sync to localStorage
  const allSchedules = JSON.parse(localStorage.getItem('strokecareSchedules') || '[]');
  allSchedules.push(sched);
  localStorage.setItem('strokecareSchedules', JSON.stringify(allSchedules));

  closeScheduleModal();
  renderSchedule();
  toast('Jadwal berhasil ditambahkan', 'success');
}

function removeSchedule(id) {
  state.schedules = state.schedules.filter(s => s.id !== id);

  // Sync to localStorage
  let allSchedules = JSON.parse(localStorage.getItem('strokecareSchedules') || '[]');
  allSchedules = allSchedules.filter(s => s.id !== id);
  localStorage.setItem('strokecareSchedules', JSON.stringify(allSchedules));

  renderSchedule();
  toast('Jadwal berhasil dihapus', 'success');
}

/* ===== MONITORING ===== */

// Panduan feedback per latihan (sesuai dataset)
const EXERCISE_GUIDES = {
  'Mengangkat Objek': [
    'Angkat lengan ke atas secara perlahan',
    'Pastikan siku menekuk saat mengangkat',
    'Turunkan lengan dengan terkontrol',
  ],
  'Ekstensi Siku': [
    'Tekuk siku terlebih dahulu',
    'Luruskan siku penuh untuk menghitung repetisi',
    'Jaga bahu tetap diam saat meluruskan',
  ],
  'Angkat Pergelangan Tangan': [
    'Tekuk pergelangan ke bawah',
    'Angkat pergelangan tangan ke atas',
    'Gerakkan hanya pergelangan, bukan siku',
  ],
  'Membuka Tangan': [
    'Genggam tangan penuh untuk memulai',
    'Buka jari-jari secara penuh',
    'Tahan posisi terbuka sebentar',
  ],
};

// Sinkronkan pilihan latihan ke vision.js
function handleExerciseChange(value) {
  if (typeof setCurrentExercise === 'function') {
    setCurrentExercise(value);
  }
  // Tampilkan panduan latihan
  const guides = EXERCISE_GUIDES[value] || [];
  const guideEl = document.getElementById('mon-exercise-guide');
  if (guideEl && guides.length) {
    guideEl.innerHTML = guides.map(g => `<li>• ${g}</li>`).join('');
  }
}

function handleMonStart() {
  monActive = true;
  monPaused = false;
  monTimer = 0;
  monMovements = 0;
  monCorrect = 0;
  monWrong = 0;

  const exerciseSelect = document.getElementById('mon-exercise-type');
  const exerciseName = exerciseSelect.value;
  exerciseSelect.disabled = true;

  // Beritahu vision.js latihan yang dipilih
  if (typeof setCurrentExercise === 'function') setCurrentExercise(exerciseName);

  // Callback: vision.js memanggil ini setiap kali rep BERHASIL (Complete)
  if (typeof setOnRepCounted === 'function') {
    setOnRepCounted(() => {
      if (!monActive || monPaused) return;
      monCorrect++;
      monMovements++;
      updateMonStats();
    });
  }

  // Callback: vision.js memanggil ini untuk feedback gerakan
  if (typeof setOnFeedback === 'function') {
    setOnFeedback((msg, type) => {
      if (!monActive || monPaused) return;
      showFeedback(msg, type);
      // Hanya tambahkan ke total jika ini bukan feedback sukses (mencegah double-count)
      if (type === 'warning' || type === 'error') {
        monWrong++;
        monMovements++;
        updateMonStats();
      }
    });
  }

  startCamera();

  document.getElementById('camera-inactive').classList.add('hidden');
  document.getElementById('camera-active').classList.remove('hidden');
  document.getElementById('mon-status-badge').textContent = 'Aktif';
  document.getElementById('mon-status-badge').className = 'badge-active';

  document.getElementById('mon-btn-group').innerHTML = `
    <button class="btn-outline w-full" onclick="handleMonPause()">${icons.pause}Jeda</button>
    <button class="btn-primary w-full" onclick="handleMonStop()">Selesai</button>
    <button class="btn-outline w-full" onclick="handleMonReset()" style="color:#64748b;">${icons.rotateCcw}Reset</button>
  `;

  showFeedback(`Latihan: ${exerciseName} — Posisikan diri di depan kamera`, 'success');

  // Timer
  monTimerInterval = setInterval(() => {
    monTimer++;
    document.getElementById('mon-timer').textContent = formatTime(monTimer);
    // Sync ke vision.js untuk HUD
    if (typeof setSessionElapsed === 'function') setSessionElapsed(monTimer);
  }, 1000);

  toast('Monitoring dimulai', 'success');
}

function handleMonPause() {
  monPaused = !monPaused;
  if (monPaused) {
    clearInterval(monTimerInterval);
    clearInterval(monFeedbackInterval);
    document.getElementById('mon-status-badge').textContent = 'Dijeda';
    document.getElementById('mon-btn-group').innerHTML = `
      <button class="btn-primary w-full" onclick="resumeMonitoring()">${icons.play}Lanjutkan</button>
      <button class="btn-primary w-full" onclick="handleMonStop()">Selesai</button>
      <button class="btn-outline w-full" onclick="handleMonReset()">${icons.rotateCcw}Reset</button>
    `;
    toast('Latihan dijeda', 'info');
  }
}

function resumeMonitoring() {
  monPaused = false;
  document.getElementById('mon-status-badge').textContent = 'Aktif';
  document.getElementById('mon-status-badge').className = 'badge-active';
  document.getElementById('mon-btn-group').innerHTML = `
    <button class="btn-outline w-full" onclick="handleMonPause()">${icons.pause}Jeda</button>
    <button class="btn-primary w-full" onclick="handleMonStop()">Selesai</button>
    <button class="btn-outline w-full" onclick="handleMonReset()" style="color:#64748b;">${icons.rotateCcw}Reset</button>
  `;
  // Lanjutkan timer
  monTimerInterval = setInterval(() => {
    monTimer++;
    document.getElementById('mon-timer').textContent = formatTime(monTimer);
    if (typeof setSessionElapsed === 'function') setSessionElapsed(monTimer);
  }, 1000);
  toast('Latihan dilanjutkan', 'info');
}

async function handleMonStop() {
  stopMonitoring();

  const totalMov = monCorrect + (monWrong || 0);
  const score = totalMov > 0 ? Math.round((monCorrect / totalMov) * 100) : 0;
  const now = new Date();
  const date = getLocalDateString();
  const time = now.toTimeString().split(' ')[0].substring(0, 5);
  const exerciseType = document.getElementById('mon-exercise-type').value;

  const session = {
    patientId: state.user?.id || '',
    date,
    time,
    exerciseType,
    score,
    feedback: score >= 90 ? 'Gerakan sempurna! Pertahankan' : score >= 75 ? 'Gerakan sudah baik, tetap konsisten' : score >= 60 ? 'Tingkatkan akurasi gerakan' : 'Perlu latihan lebih lanjut',
    correctMovements: monCorrect,
    totalMovements: totalMov,
  };

  state.sessions.unshift(session);

  // Tandai jadwal yang sesuai sebagai sudah selesai hari ini
  // Jika user datang dari klik jadwal dashboard, gunakan activeScheduleId
  // Jika tidak, cari jadwal yang cocok dengan exerciseType
  let schedToComplete = null;
  if (activeScheduleId) {
    schedToComplete = state.schedules.find(s => s.id === activeScheduleId);
    activeScheduleId = null;
  } else {
    // Cari jadwal dengan exerciseType yang sama yang belum selesai hari ini
    schedToComplete = state.schedules.find(s =>
      s.exerciseType === exerciseType && !isScheduleCompletedToday(s.id)
    );
  }
  if (schedToComplete) {
    markScheduleCompleted(schedToComplete.id);
  }

  // Simpan ke Firestore
  try {
    await fbSaveSession(state.user?.id || '', session);
  } catch (err) {
    console.warn('[handleMonStop] Gagal simpan ke Firestore, fallback localStorage:', err);
    const allSessions = JSON.parse(localStorage.getItem('strokecareSessions') || '[]');
    allSessions.unshift(session);
    localStorage.setItem('strokecareSessions', JSON.stringify(allSessions));
  }

  state.notifications.unshift({
    id: 'notif' + Date.now(),
    title: 'Latihan Selesai',
    message: `Skor latihan: ${score}%. Gerakan benar: ${monCorrect}/${totalMov}`,
    time,
    read: false,
    type: 'success',
  });

  toast(`Latihan selesai! Skor: ${score}%`, 'success');
  updateNotifBadge();

  setTimeout(() => {
    showSection('feedback');
  }, 1500);
}

function handleMonReset() {
  stopMonitoring();
  monWrong = 0;
  if (typeof setSessionElapsed === 'function') setSessionElapsed(0);
  document.getElementById('mon-timer').textContent = '00:00';
  updateMonStats();
  document.getElementById('mon-feedback-box').classList.add('hidden');
  document.getElementById('mon-feedback-box').className = 'card mt-4 hidden';
  toast('Sesi direset', 'info');
}

function stopMonitoring() {
  clearInterval(monTimerInterval);
  clearInterval(monFeedbackInterval);
  monActive = false;
  monPaused = false;

  // Bersihkan callbacks vision.js
  if (typeof setOnRepCounted === 'function') setOnRepCounted(null);
  if (typeof setOnFeedback === 'function') setOnFeedback(null);

  stopCamera();

  const cameraInactive = document.getElementById('camera-inactive');
  const cameraActive = document.getElementById('camera-active');
  if (cameraInactive) cameraInactive.classList.remove('hidden');
  if (cameraActive) cameraActive.classList.add('hidden');

  const statusBadge = document.getElementById('mon-status-badge');
  if (statusBadge) { statusBadge.textContent = 'Nonaktif'; statusBadge.className = 'badge-outline'; }

  const exerciseSelect = document.getElementById('mon-exercise-type');
  if (exerciseSelect) exerciseSelect.disabled = false;

  const btnGroup = document.getElementById('mon-btn-group');
  if (btnGroup) btnGroup.innerHTML = `<button class="btn-primary w-full" onclick="handleMonStart()">${icons.play}Mulai Latihan</button>`;
}

function showFeedback(message, type) {
  const box = document.getElementById('mon-feedback-box');
  const fbIcons = { success: icons.checkCircle, warning: icons.alertTri, error: icons.xCircle };
  const textClass = { success: 'feedback-text-success', warning: 'feedback-text-warning', error: 'feedback-text-error' };
  box.className = `card mt-4 feedback-box-${type}`;
  box.innerHTML = `
    <div class="feedback-inner">
      <span class="feedback-icon">${fbIcons[type]}</span>
      <div>
        <h3 style="margin-bottom:4px;font-size:14px;">Feedback AI</h3>
        <p class="text-3xl ${textClass[type]}" style="font-size:16px;font-weight:normal;">${message}</p>
      </div>
    </div>
  `;
}

function updateMonStats() {
  // Akurasi = gerakan benar / total gerakan terdeteksi × 100
  // total = benar + salah; jika hanya ada gerakan benar, akurasi = 100%
  const totalMov = monCorrect + (monWrong || 0);
  const accuracy = totalMov > 0 ? Math.round((monCorrect / totalMov) * 100) : 0;
  document.getElementById('mon-movements').textContent = totalMov;
  document.getElementById('mon-correct').textContent = monCorrect;
  document.getElementById('mon-wrong').textContent = monWrong || 0;
  document.getElementById('mon-accuracy').textContent = accuracy + '%';
  document.getElementById('mon-progress').style.width = accuracy + '%';
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
}

async function startCamera() {
  const video = document.getElementById('video-feed');
  if (video) {
    await startVision(video);
  }
}

function stopCamera() {
  stopVision();
  const video = document.getElementById('video-feed');
  if (video) {
    video.srcObject = null;
  }
}

/* ===== FEEDBACK ===== */
function renderFeedback() {
  const sessions = state.sessions || [];
  const feedbacks = state.feedbacks || [];
  const list = document.getElementById('feedback-list');
  const docList = document.getElementById('doctor-feedback-list');

  if (docList) docList.innerHTML = '';

  if (sessions.length === 0 && feedbacks.length === 0) {
    list.innerHTML = `
      <div class="card">
        <div class="card-content text-center" style="padding:40px;">
          <div style="margin-bottom:12px;color:#94a3b8;">${icons.msgSquare}</div>
          <p style="color:#64748b;">Belum ada riwayat sesi latihan atau feedback</p>
          <p style="font-size:13px;color:#94a3b8;margin-top:6px;">Mulai latihan untuk mendapatkan feedback dari sistem</p>
        </div>
      </div>
    `;
    document.getElementById('feedback-summary').style.display = 'none';
    return;
  }

  const scoreBadge = (score) => {
    if (score >= 90) return '<span class="score-badge great">Sangat Baik</span>';
    if (score >= 75) return '<span class="score-badge good">Baik</span>';
    if (score >= 50) return '<span class="score-badge ok">Cukup</span>';
    return '<span class="score-badge bad">Perlu Latihan</span>';
  };

  const getTrend = (session) => {
    const idx = sessions.indexOf(session);
    if (idx === -1 || idx >= sessions.length - 1) return '';
    const diff = session.score - sessions[idx + 1].score;
    if (diff > 0) return icons.trendUp;
    if (diff < 0) return icons.trendDown;
    return icons.arrowRight;
  };

  const combined = [];
  feedbacks.forEach(fb => {
    // If fb.date has 'T', it's already an ISO string. If not, construct a parseable string.
    let dateStr = fb.date;
    if (dateStr.includes('T')) {
      dateStr = dateStr.split('T')[0];
    }
    const d = new Date(`${dateStr} ${fb.time || '00:00'}`);
    combined.push({
      type: 'doctor',
      dateObj: d,
      data: fb
    });
  });
  sessions.forEach(s => {
    let dateStr = s.date;
    if (dateStr.includes('T')) {
      dateStr = dateStr.split('T')[0];
    }
    const d = new Date(`${dateStr} ${s.time || '00:00'}`);
    combined.push({
      type: 'session',
      dateObj: d,
      data: s
    });
  });

  combined.sort((a, b) => b.dateObj - a.dateObj);

  list.innerHTML = combined.map(item => {
    if (item.type === 'doctor') {
      const fb = item.data;
      return `
      <div class="card" style="border-left: 4px solid #3b82f6; margin-bottom: 12px; background-color: #eff6ff;">
        <div class="card-content" style="padding: 16px 20px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <h3 style="font-size: 15px; color: #1e3a8a; font-weight: 600; display: flex; align-items: center; gap: 6px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg> Feedback dari Dokter
            </h3>
            <span style="font-size: 12px; color: #64748b;">${new Date(fb.date + 'T' + (fb.time || '00:00')).toLocaleDateString('id-ID')} ${fb.time ? fb.time : ''}</span>
          </div>
          <p style="font-size: 14px; color: #334155; line-height: 1.5; white-space: pre-wrap;">${fb.text}</p>
        </div>
      </div>
      `;
    } else {
      const s = item.data;
      const wrong = Math.max(0, s.totalMovements - s.correctMovements);
      const akurasi = s.totalMovements > 0
        ? Math.round((s.correctMovements / s.totalMovements) * 100)
        : s.score || 0;
      const tip = akurasi >= 90
        ? `<div class="info-box green" style="margin-top:10px;"><p style="font-size:13px;color:#15803d;">${icons.check}Sangat baik! Pertahankan konsistensi latihan Anda</p></div>`
        : akurasi < 60
          ? `<div class="info-box yellow" style="margin-top:10px;"><p style="font-size:13px;color:#a16207;margin-bottom:6px;">Saran untuk meningkatkan:</p>
            <ul class="tips-list"><li>• Perhatikan posisi tubuh dan postur</li><li>• Lakukan gerakan lebih perlahan dan terkontrol</li><li>• Ikuti instruksi feedback real-time</li><li>• Konsultasikan dengan fisioterapis jika kesulitan</li></ul></div>`
          : '';

      return `
        <div class="feedback-item">
          <div class="feedback-item-header">
            <div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                <span style="font-size:15px;font-weight:600;">${s.exerciseType}</span>
                ${scoreBadge(akurasi)}
                <span>${getTrend(s)}</span>
              </div>
              <p style="font-size:12px;color:#64748b;">${icons.calendar} ${s.date} &nbsp; ${icons.clock} ${s.time}</p>
            </div>
            <div class="text-right">
              <div class="feedback-score">${akurasi}%</div>
              <div class="feedback-score-sub">${s.correctMovements}/${s.totalMovements} gerakan</div>
            </div>
          </div>
          <div style="margin-bottom:12px;">
            <div class="flex-between text-sm mb-1"><span>Akurasi Gerakan</span><span>${akurasi}%</span></div>
            <div class="progress-bar"><div class="progress-fill" style="width:${akurasi}%"></div></div>
          </div>
          <div class="feedback-ai-box">
            <span>${icons.msgSquare}</span>
            <div>
              <p style="font-size:12px;margin-bottom:4px;">Feedback AI:</p>
              <p style="font-size:14px;color:#1e3a8a;">${s.feedback}</p>
            </div>
          </div>
          <div class="split-row">
            <div class="info-box green"><p class="text-sm text-gray">Gerakan Benar</p><p style="font-size:24px;color:#15803d;">${s.correctMovements}</p></div>
            <div class="info-box red"><p class="text-sm text-gray">Gerakan Salah</p><p style="font-size:24px;color:#b91c1c;">${wrong}</p></div>
          </div>
          ${tip}
        </div>
      `;
    }
  }).join('');

  // Summary
  if (sessions.length > 0) {
    const total = sessions.length;
    const avg = Math.round(sessions.reduce((a, s) => {
      const ak = s.totalMovements > 0
        ? Math.round((s.correctMovements / s.totalMovements) * 100)
        : s.score || 0;
      return a + ak;
    }, 0) / total);
    const totalCorrect = sessions.reduce((a, s) => a + s.correctMovements, 0);
    document.getElementById('fb-total').textContent = total;
    document.getElementById('fb-avg').textContent = avg + '%';
    document.getElementById('fb-correct-total').textContent = totalCorrect;
    document.getElementById('feedback-summary').style.display = '';
  } else {
    document.getElementById('feedback-summary').style.display = 'none';
  }
}

/* ===== REPORTS ===== */
function renderReports() {
  const sessions = state.sessions;
  const avgScore = sessions.length > 0
    ? Math.round(sessions.reduce((acc, s) => acc + s.score, 0) / sessions.length)
    : 0;

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const lastWeek = sessions.filter(s => new Date(s.date) >= weekAgo).length;

  const getTrend = () => {
    if (sessions.length < 2) return 'Belum cukup data';
    const r3 = sessions.slice(0, 3);
    const o3 = sessions.slice(3, 6);
    if (o3.length === 0) return 'Belum cukup data';
    const rAvg = r3.reduce((a, s) => a + s.score, 0) / r3.length;
    const oAvg = o3.reduce((a, s) => a + s.score, 0) / o3.length;
    if (rAvg > oAvg + 5) return 'Meningkat Signifikan';
    if (rAvg > oAvg) return 'Meningkat';
    if (rAvg < oAvg - 5) return 'Menurun';
    return 'Stabil';
  };

  document.getElementById('reports-stats').innerHTML = `
    <div class="stat-card"><div class="stat-card-header"><span class="stat-card-title">Total Sesi</span><span>${icons.barChart}</span></div><div class="stat-card-value">${sessions.length}</div></div>
    <div class="stat-card"><div class="stat-card-header"><span class="stat-card-title">Rata-rata Skor</span><span>${icons.target}</span></div><div class="stat-card-value">${avgScore}%</div></div>
    <div class="stat-card"><div class="stat-card-header"><span class="stat-card-title">Minggu Ini</span><span>${icons.calendar}</span></div><div class="stat-card-value">${lastWeek}</div></div>
    <div class="stat-card"><div class="stat-card-header"><span class="stat-card-title">Trend</span><span>${icons.trendUp}</span></div><div class="stat-card-value" style="font-size:16px;">${getTrend()}</div></div>
  `;



  const tableCard = document.getElementById('reports-table-card');
  const reportsTbl = document.getElementById('reports-table');
  const reportsTbody = document.getElementById('reports-tbody');

  if (sessions.length === 0) {
    // Sembunyikan tabel, tampilkan pesan kosong di dalam card
    if (reportsTbl) reportsTbl.style.display = 'none';
    // Hapus pesan lama jika ada
    const existing = tableCard.querySelector('.reports-empty-msg');
    if (!existing) {
      const emptyDiv = document.createElement('div');
      emptyDiv.className = 'reports-empty-msg';
      emptyDiv.style.cssText = 'padding:40px;text-align:center;';
      emptyDiv.innerHTML = `
        <p style="color:#64748b;font-size:14px;">Belum ada data latihan</p>
        <p style="color:#94a3b8;font-size:13px;margin-top:6px;">Selesaikan sesi monitoring untuk melihat laporan di sini</p>
      `;
      tableCard.appendChild(emptyDiv);
    }
    return;
  }

  // Ada data — tampilkan tabel, hapus pesan kosong
  if (reportsTbl) reportsTbl.style.display = '';
  const emptyMsg = tableCard.querySelector('.reports-empty-msg');
  if (emptyMsg) emptyMsg.remove();

  const tdStyle = 'padding:12px 16px;border-bottom:1px solid #f1f5f9;';
  if (reportsTbody) {
    reportsTbody.innerHTML = sessions.map((s, idx) => {
      const wrong = Math.max(0, s.totalMovements - s.correctMovements);
      const akurasi = s.totalMovements > 0
        ? Math.round((s.correctMovements / s.totalMovements) * 100)
        : s.score || 0;
      const scoreColor = akurasi >= 90 ? '#16a34a' : akurasi >= 70 ? '#d97706' : '#dc2626';
      const rowBg = idx % 2 !== 0 ? 'background:#f8fafc;' : '';
      return `
        <tr style="${rowBg}" onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='${idx % 2 !== 0 ? '#f8fafc' : ''}'">
          <td style="${tdStyle}">${new Date(s.date).toLocaleDateString('id-ID')}</td>
          <td style="${tdStyle}">${s.exerciseType}</td>
          <td style="${tdStyle}font-weight:500;">${akurasi}%</td>
          <td style="${tdStyle}color:#16a34a;font-weight:600;">${s.correctMovements}</td>
          <td style="${tdStyle}color:#dc2626;font-weight:600;">${wrong}</td>
          <td style="${tdStyle}color:${scoreColor};font-weight:700;">${akurasi}%</td>
        </tr>
      `;
    }).join('');
  }
}

/* ===== NOTIFICATIONS ===== */
function renderNotifications() {
  const notifs = state.notifications;
  const unread = notifs.filter(n => !n.read).length;
  const nIcons = { success: icons.checkCircle, reminder: icons.clock, warning: icons.alertTri, info: icons.info };

  const titleEl = document.getElementById('notif-title');
  titleEl.innerHTML = `Notifikasi ${unread > 0 ? `<span class="badge-new">${unread} baru</span>` : ''}`;

  const markAllBtn = document.getElementById('mark-all-btn');
  markAllBtn.style.display = unread > 0 ? '' : 'none';

  if (notifs.length === 0) {
    document.getElementById('notif-list').innerHTML = `
      <div class="card">
        <div class="card-content text-center" style="padding:40px;">
          <div style="margin-bottom:12px;color:#94a3b8;">${icons.bell}</div>
          <p style="color:#64748b;">Belum ada notifikasi</p>
          <p style="font-size:13px;color:#94a3b8;margin-top:6px;">Notifikasi akan muncul di sini ketika ada update</p>
        </div>
      </div>
    `;
    return;
  }

  document.getElementById('notif-list').innerHTML = notifs.map(n => `
    <div class="notif-item ${n.read ? 'read' : 'unread'}">
      <span class="notif-icon">${nIcons[n.type] || icons.bell}</span>
      <div class="notif-content">
        <div class="notif-title">
          ${n.title}
          ${!n.read ? '<span class="badge-new">Baru</span>' : ''}
        </div>
        <p class="notif-msg">${n.message}</p>
        <p class="notif-time">${n.time}</p>
      </div>
      ${!n.read ? `<button class="btn-outline" style="font-size:12px;padding:6px 10px;" onclick="markNotifRead('${n.id}')">Tandai Dibaca</button>` : ''}
    </div>
  `).join('');
}

function markNotifRead(id) {
  const n = state.notifications.find(n => n.id === id);
  if (n) n.read = true;
  renderNotifications();
  updateNotifBadge();
  toast('Notifikasi ditandai sudah dibaca', 'success');
}

function handleMarkAllRead() {
  state.notifications.forEach(n => n.read = true);
  renderNotifications();
  updateNotifBadge();
  toast('Semua notifikasi ditandai sudah dibaca', 'success');
}


/* ===== DOCTOR DASHBOARD ===== */
async function renderDoctorDashboard() {
  let patients = [];
  let totalSchedules = 0;
  let totalFeedbacks = 0;

  try {
    const rawPatients = await fbGetAllPatients();
    // Ambil session count per pasien
    patients = await Promise.all(rawPatients.map(async u => {
      const [sessions, schedules, feedbacks] = await Promise.all([
        fbGetSessions(u.id),
        fbGetSchedules(u.id),
        fbGetFeedbacks(u.id)
      ]);
      const lastScore = sessions.length > 0 ? sessions[0].score : null;
      totalSchedules += schedules.length;
      totalFeedbacks += feedbacks.length;
      return {
        id: u.id,
        name: u.name,
        age: u.age || 0,
        dob: u.dob || '-',
        lastScore,
        sessionCount: sessions.length,
        scheduleCount: schedules.length,
        feedbackCount: feedbacks.length
      };
    }));
  } catch (err) {
    console.warn('[renderDoctorDashboard] Firestore error:', err);
  }

  // FALLBACK: Jika Firestore kosong atau gagal, ambil dari localStorage
  if (patients.length === 0) {
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const allSessions = JSON.parse(localStorage.getItem('strokecareSessions') || '[]');
    const allSchedules = JSON.parse(localStorage.getItem('strokecareSchedules') || '[]');
    const allFeedbacks = JSON.parse(localStorage.getItem('strokecareFeedbacks') || '[]');
    totalSchedules = allSchedules.length;
    totalFeedbacks = allFeedbacks.length;
    patients = registeredUsers.filter(u => u.role === 'Pasien' || u.role === 'Patient' || u.role === 'patient').map(u => {
      const userSessions = allSessions.filter(s => s.patientId === u.id);
      const userSchedules = allSchedules.filter(s => s.patientId === u.id);
      const userFeedbacks = allFeedbacks.filter(f => f.patientId === u.id);
      return {
        id: u.id, name: u.name, age: u.age || 0, dob: u.dob || '-',
        lastScore: userSessions.length > 0 ? userSessions[0].score : null,
        sessionCount: userSessions.length, scheduleCount: userSchedules.length,
        feedbackCount: userFeedbacks.length
      };
    });
  }

  const scoredPatients = patients.filter(p => p.lastScore !== null);
  const avgScore = scoredPatients.length > 0
    ? Math.round(scoredPatients.reduce((a, p) => a + p.lastScore, 0) / scoredPatients.length)
    : 0;
  const critical = scoredPatients.filter(p => p.lastScore < 75).length;

  document.getElementById('doctor-stats').innerHTML = `
    <div class="stat-card"><div class="stat-card-header"><span class="stat-card-title">Total Pasien</span></div><div class="stat-card-value">${patients.length}</div></div>
    <div class="stat-card"><div class="stat-card-header"><span class="stat-card-title">Rata-rata Skor</span></div><div class="stat-card-value">${avgScore > 0 ? avgScore + '%' : '-'}</div></div>
    <div class="stat-card"><div class="stat-card-header"><span class="stat-card-title">Pasien Perlu Perhatian</span></div><div class="stat-card-value">${critical}</div></div>
    <div class="stat-card"><div class="stat-card-header"><span class="stat-card-title">Jadwal / Feedback</span></div><div class="stat-card-value">${totalSchedules} / ${totalFeedbacks}</div></div>
  `;

  const getStatus = (score) => {
    if (score === null) return { text: 'Belum Latihan', color: '#94a3b8' };
    if (score >= 85) return { text: 'Baik', color: '#16a34a' };
    if (score >= 75) return { text: 'Perlu Perhatian', color: '#f59e0b' };
    return { text: 'Kritis', color: '#ef4444' };
  };

  const listEl = document.getElementById('doctor-patient-list');
  if (patients.length === 0) {
    listEl.innerHTML = `<div style="text-align:center;padding:32px;color:#64748b;background:white;border:1px solid #e2e8f0;border-radius:12px;">Belum ada pasien terdaftar</div>`;
  } else {
    listEl.innerHTML = patients.map(p => {
      const status = getStatus(p.lastScore);
      return `
        <div class="card" onclick="openDocPatientModal('${p.id}', '${p.name}')" style="padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; transition: border-color 0.2s;" onmouseover="this.style.borderColor='#3b82f6'" onmouseout="this.style.borderColor='#e2e8f0'">
          <div>
            <p style="font-size: 15px; font-weight: 600; margin-bottom: 2px;">${p.name}</p>
            <p style="font-size: 12px; color: #64748b;">${p.age} tahun • Lahir ${formatDateID(p.dob)}</p>
            <p style="font-size: 11px; color: #94a3b8; margin-top: 4px;">${p.sessionCount} sesi latihan • ${p.scheduleCount} jadwal • ${p.feedbackCount} feedback dokter</p>
          </div>
          <div style="text-align: right; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 16px; font-weight: 700;">${p.lastScore !== null ? p.lastScore + '%' : '-'}</span>
            <span style="padding: 4px 12px; border-radius: 20px; font-size: 11px; color: white; background: ${status.color};">${status.text}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  const schedSelect = document.getElementById('doc-sched-patient');
  const fbSelect = document.getElementById('doc-feedback-patient');

  const options = patients.map(p => `<option value="${p.id}">${p.name} (${p.age} tahun)</option>`).join('');
  if (schedSelect) schedSelect.innerHTML = options;
  if (fbSelect) fbSelect.innerHTML = options;
}

async function handleDocAddSchedule() {
  const patientId = document.getElementById('doc-sched-patient').value;
  if (!patientId) {
    toast('Silakan pilih pasien', 'warning');
    return;
  }

  const sched = {
    day: document.getElementById('doc-sched-day').value,
    time: document.getElementById('doc-sched-time').value,
    exerciseType: document.getElementById('doc-sched-exercise').value,
    duration: parseInt(document.getElementById('doc-sched-duration').value),
    createdByDoctor: true
  };

  try {
    await fbAddSchedule(patientId, sched);
    toast('Jadwal berhasil disimpan', 'success');
  } catch (err) {
    console.warn('[handleDocAddSchedule] Firestore error, fallback:', err);
    const allSchedules = JSON.parse(localStorage.getItem('strokecareSchedules') || '[]');
    allSchedules.push({ id: 'schedule' + Date.now(), patientId, ...sched });
    localStorage.setItem('strokecareSchedules', JSON.stringify(allSchedules));
    toast('Jadwal disimpan (offline)', 'success');
  }
  renderDoctorDashboard();
}

async function handleDocAddFeedback() {
  const patientId = document.getElementById('doc-feedback-patient').value;
  const text = document.getElementById('doc-feedback-text').value.trim();

  if (!patientId || !text) {
    toast('Harap lengkapi semua field', 'warning');
    return;
  }

  try {
    await fbAddFeedback(patientId, text);
    toast('Feedback berhasil dikirim', 'success');
  } catch (err) {
    console.warn('[handleDocAddFeedback] Firestore error, fallback:', err);
    const allFeedbacks = JSON.parse(localStorage.getItem('strokecareFeedbacks') || '[]');
    allFeedbacks.push({ id: 'feedback' + Date.now(), patientId, text, date: new Date().toISOString().split('T')[0] });
    localStorage.setItem('strokecareFeedbacks', JSON.stringify(allFeedbacks));
    toast('Feedback dikirim (offline)', 'success');
  }

  document.getElementById('doc-feedback-text').value = '';
  renderDoctorDashboard();
}

async function openDocPatientModal(patientId, patientName) {
  document.getElementById('modal-doc-patient').classList.remove('hidden');
  document.getElementById('doc-patient-name').textContent = patientName;
  document.getElementById('doc-patient-sub').textContent = 'Memuat data...';

  try {
    let sessions = [];
    try {
      sessions = await fbGetSessions(patientId);
    } catch (e) {
      const allSessions = JSON.parse(localStorage.getItem('strokecareSessions') || '[]');
      sessions = allSessions.filter(s => s.patientId === patientId);
    }

    document.getElementById('doc-patient-sub').textContent = `${sessions.length} sesi latihan selesai`;

    const avgScore = sessions.length > 0
      ? Math.round(sessions.reduce((acc, s) => acc + s.score, 0) / sessions.length)
      : 0;

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const lastWeek = sessions.filter(s => new Date(s.date) >= weekAgo).length;

    const getTrend = () => {
      if (sessions.length < 2) return 'Belum cukup data';
      const r3 = sessions.slice(0, 3);
      const o3 = sessions.slice(3, 6);
      if (o3.length === 0) return 'Belum cukup data';
      const rAvg = r3.reduce((a, s) => a + s.score, 0) / r3.length;
      const oAvg = o3.reduce((a, s) => a + s.score, 0) / o3.length;
      if (rAvg > oAvg + 5) return 'Meningkat Signifikan';
      if (rAvg > oAvg) return 'Meningkat';
      if (rAvg < oAvg - 5) return 'Menurun';
      return 'Stabil';
    };

    document.getElementById('doc-patient-stats').innerHTML = `
      <div class="stat-card"><div class="stat-card-header"><span class="stat-card-title">Total Sesi</span><span>${icons.barChart}</span></div><div class="stat-card-value">${sessions.length}</div></div>
      <div class="stat-card"><div class="stat-card-header"><span class="stat-card-title">Rata-rata Skor</span><span>${icons.target}</span></div><div class="stat-card-value">${avgScore}%</div></div>
      <div class="stat-card"><div class="stat-card-header"><span class="stat-card-title">Minggu Ini</span><span>${icons.calendar}</span></div><div class="stat-card-value">${lastWeek}</div></div>
      <div class="stat-card"><div class="stat-card-header"><span class="stat-card-title">Trend</span><span>${icons.trendUp}</span></div><div class="stat-card-value" style="font-size:16px;">${getTrend()}</div></div>
    `;

    const tbody = document.getElementById('doc-patient-tbody');
    if (sessions.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:20px;color:#64748b;">Belum ada data latihan</td></tr>';
    } else {
      const tdStyle = 'padding:12px 16px;border-bottom:1px solid #f1f5f9;';
      tbody.innerHTML = sessions.map((s, idx) => {
        const wrong = Math.max(0, s.totalMovements - s.correctMovements);
        const akurasi = s.totalMovements > 0
          ? Math.round((s.correctMovements / s.totalMovements) * 100)
          : s.score || 0;
        const scoreColor = akurasi >= 90 ? '#16a34a' : akurasi >= 70 ? '#d97706' : '#dc2626';
        const rowBg = idx % 2 !== 0 ? 'background:#f8fafc;' : '';
        return `
          <tr style="${rowBg}" onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='${idx % 2 !== 0 ? '#f8fafc' : ''}'">
            <td style="${tdStyle}">${new Date(s.date).toLocaleDateString('id-ID')}</td>
            <td style="${tdStyle}">${s.exerciseType}</td>
            <td style="${tdStyle}font-weight:500;">${akurasi}%</td>
            <td style="${tdStyle}color:#16a34a;font-weight:600;">${s.correctMovements}</td>
            <td style="${tdStyle}color:#dc2626;font-weight:600;">${wrong}</td>
            <td style="${tdStyle}color:${scoreColor};font-weight:700;">${akurasi}%</td>
          </tr>
        `;
      }).join('');
    }

  } catch (err) {
    console.error('Error fetching sessions for modal:', err);
    document.getElementById('doc-patient-sub').textContent = 'Gagal memuat data (offline)';
  }
}

function closeDocPatientModal() {
  document.getElementById('modal-doc-patient').classList.add('hidden');
}

/* ===== INIT ===== */
function acceptCookies() {
  localStorage.setItem('cookiesAccepted', 'true');
  const banner = document.getElementById('cookie-banner');
  if (banner) {
    banner.classList.add('hidden');
  }
}

function rejectCookies() {
  localStorage.setItem('cookiesAccepted', 'false');
  const banner = document.getElementById('cookie-banner');
  if (banner) {
    banner.classList.add('hidden');
  }
}

(function init() {
  // Tampilkan cookie banner
  setTimeout(() => {
    const banner = document.getElementById('cookie-banner');
    if (banner && !document.getElementById('page-landing').classList.contains('hidden')) {
      banner.classList.remove('hidden');
    }
  }, 500);

  // Mulai penjadwalan notifikasi
  let notifiedMap = {};
  setInterval(() => {
    if (!state.user || state.user.role !== 'patient' || !state.schedules) return;

    const now = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const currentDay = days[now.getDay()];

    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const currentTime = `${h}:${m}`;

    state.schedules.forEach(sched => {
      if (sched.day === currentDay && sched.time === currentTime) {
        const schedKey = `${sched.id}-${now.toISOString().split('T')[0]}`;

        if (!notifiedMap[schedKey]) {
          notifiedMap[schedKey] = true;

          state.notifications.unshift({
            id: 'notif' + Date.now(),
            title: 'Saatnya Latihan!',
            message: `Waktunya latihan ${sched.exerciseType} selama ${sched.duration} menit.`,
            time: currentTime,
            read: false,
            type: 'reminder',
          });

          updateNotifBadge();
          renderNotifications();

          // Refresh dashboard if it's currently open to show latest notifications
          const dashboardSection = document.getElementById('section-dashboard');
          if (dashboardSection && !dashboardSection.classList.contains('hidden')) {
            renderDashboard();
          }

          toast('Saatnya latihan: ' + sched.exerciseType, 'info');
        }
      }
    });
  }, 10000); // Cek setiap 10 detik

  // Gunakan Firebase Auth state sebagai sumber kebenaran
  if (typeof fbOnAuthChanged === 'function') {
    fbOnAuthChanged(async (user) => {
      if (user) {
        state.user = user;
        if (user.role === 'patient') {
          await loadUserData();
          navigate('app');
        } else {
          navigate('doctor');
          renderDoctorDashboard();
        }
      } else {
        // Fallback: cek localStorage
        const saved = localStorage.getItem('user');
        const isLogin = localStorage.getItem('isLogin');
        if (isLogin && saved) {
          state.user = JSON.parse(saved);
          if (state.user.role === 'patient') {
            await loadUserData();
            navigate('app');
          } else {
            navigate('doctor');
            renderDoctorDashboard();
          }
        } else {
          navigate('landing');
        }
      }
    });
  } else {
    navigate('landing');
  }
})();


// Fungsi helper untuk clear data (gunakan hanya untuk testing/debug)
function clearStrokeCareData() {
  clearAllStrokeCareData();
}

function clearAllStrokeCareData() {
  if (confirm('Hapus semua data (Sesi Latihan, Jadwal, dan Feedback) dari semua pasien? Tindakan ini tidak dapat dibatalkan.')) {
    localStorage.removeItem('strokecareSessions');
    localStorage.removeItem('strokecareSchedules');
    localStorage.removeItem('strokecareFeedbacks');
    state.sessions = [];
    state.schedules = [];
    state.feedbacks = [];
    toast('Semua data berhasil di-reset', 'info');

    if (state.user.role === 'Doctor') {
      renderDoctorDashboard();
    } else {
      renderDashboard();
      renderReports();
      renderSchedule();
      renderFeedback();
    }
  }
}

// ═══════════════════════════════════════════════════════════
// EXPOSE GLOBALS — Pastikan semua fungsi penting tersedia di window
// ═══════════════════════════════════════════════════════════
window.handleLogout        = handleLogout;
window.handleLogin         = handleLogin;
window.handleRegister      = handleRegister;
window.navigate            = navigate;
window.showSection         = showSection;
window.handleMonStart      = handleMonStart;
window.handleMonStop       = handleMonStop;
window.handleMonPause      = handleMonPause;
window.resumeMonitoring    = resumeMonitoring;
window.handleMonReset      = handleMonReset;
window.handleExerciseChange = handleExerciseChange;
window.toggleEditProfile   = toggleEditProfile;
window.saveProfile         = saveProfile;
window.cancelEditProfile   = cancelEditProfile;
window.openScheduleModal   = openScheduleModal;
window.closeScheduleModal  = closeScheduleModal;
window.handleAddSchedule   = handleAddSchedule;
window.removeSchedule      = removeSchedule;
window.handleMarkAllRead   = handleMarkAllRead;
window.toggleLoginFaceAuth = toggleLoginFaceAuth;
window.toggleRegFaceAuth   = toggleRegFaceAuth;
window.registerFace        = registerFace;
window.verifyLoginFace     = verifyLoginFace;
window.acceptCookies       = acceptCookies;
window.rejectCookies       = rejectCookies;
