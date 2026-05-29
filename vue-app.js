/**
 * vue-app.js — Vue 3 Integration Layer for StrokeCare Link
 *
 * Layer ini TIDAK mengubah logika apapun yang sudah ada.
 * Fungsi utama:
 *   1. Menyediakan Reactive State Store (Vue 3 reactivity)
 *   2. Menyediakan Global Vue Components yang dapat dipakai ulang
 *   3. Bridge antara vanilla JS (app.js) dan Vue reactive system
 *   4. Event Bus untuk komunikasi antar komponen
 *
 * Semua fungsi global dari app.js, vision.js, face-auth.js, firebese.js
 * tetap berjalan seperti biasa. Vue hanya menambahkan lapisan reaktif di atasnya.
 */

// ═══════════════════════════════════════════════════════════
// 1. VUE 3 REACTIVE STORE (Pinia-like tanpa dependensi)
// ═══════════════════════════════════════════════════════════

const { createApp, reactive, ref, computed, watch, nextTick, toRaw } = Vue;

/**
 * StrokeCare Store — Centralized reactive state
 * Mirrors & syncs with existing global `state` object from app.js
 */
const StrokeCareStore = reactive({
  // ── Navigasi ──
  currentPage: 'landing',
  currentSection: 'dashboard',

  // ── User & Data (mirror dari app.js state) ──
  user: null,
  sessions: [],
  schedules: [],
  notifications: [],
  patients: [],
  feedbacks: [],

  // ── Monitoring State ──
  monitoring: {
    active: false,
    paused: false,
    timer: 0,
    movements: 0,
    correct: 0,
    wrong: 0,
    exerciseType: 'Mengangkat Objek',
    accuracy: 0,
  },

  // ── UI State ──
  ui: {
    sidebarCollapsed: false,
    profileEditing: false,
    modalScheduleOpen: false,
    modalDocPatientOpen: false,
    toasts: [],
    theme: localStorage.getItem('sc-theme') || 'light',
  },
});


// ═══════════════════════════════════════════════════════════
// 2. STATE BRIDGE — Sync vanilla JS ↔ Vue reactivity
// ═══════════════════════════════════════════════════════════

/**
 * Wrap fungsi global yang ada di app.js agar Vue Store
 * ikut ter-update ketika navigasi/state berubah.
 * PENTING: Fungsi asli TIDAK diubah, hanya di-wrap.
 */
function initStateBridge() {
  // ── Bridge: navigate() ──
  const _origNavigate = window.navigate;
  if (_origNavigate) {
    window.navigate = function (page) {
      _origNavigate(page);
      StrokeCareStore.currentPage = page;
      if (page === 'app') StrokeCareStore.currentSection = 'dashboard';
    };
  }

  // ── Bridge: showSection() ──
  const _origShowSection = window.showSection;
  if (_origShowSection) {
    window.showSection = function (name) {
      _origShowSection(name);
      StrokeCareStore.currentSection = name;
    };
  }

  // ── Bridge: toast() ──
  // Vue mengambil alih rendering toast sepenuhnya (menggantikan toast asli)
  const _origToast = window.toast;
  if (_origToast) {
    window.toast = function (message, type) {
      // Hanya gunakan Vue toast, TIDAK memanggil _origToast agar tidak double
      const id = Date.now() + Math.random();
      StrokeCareStore.ui.toasts.push({ id, message, type: type || 'success' });
      setTimeout(() => {
        const idx = StrokeCareStore.ui.toasts.findIndex(t => t.id === id);
        if (idx !== -1) StrokeCareStore.ui.toasts.splice(idx, 1);
      }, 3200);
    };
  }

  // ── Bridge: handleLogin / handleRegister / handleLogout ──
  const _origHandleLogin = window.handleLogin;
  if (_origHandleLogin) {
    window.handleLogin = async function () {
      await _origHandleLogin();
      syncStateFromApp();
    };
  }

  const _origHandleRegister = window.handleRegister;
  if (_origHandleRegister) {
    window.handleRegister = async function () {
      await _origHandleRegister();
      syncStateFromApp();
    };
  }

  const _origHandleLogout = window.handleLogout;
  window.handleLogout = async function () {
    try {
      if (typeof _origHandleLogout === 'function') {
        await _origHandleLogout();
      } else if (typeof handleLogout_orig === 'function') {
        await handleLogout_orig();
      }
    } catch (e) {
      console.error('[Vue Bridge] handleLogout error:', e);
    }
    // Reset Vue Store setelah logout
    StrokeCareStore.user = null;
    StrokeCareStore.sessions = [];
    StrokeCareStore.schedules = [];
    StrokeCareStore.notifications = [];
    StrokeCareStore.feedbacks = [];
    StrokeCareStore.currentPage = 'landing';
  };


  // ── Bridge: Monitoring start/stop ──
  const _origMonStart = window.handleMonStart;
  if (_origMonStart) {
    window.handleMonStart = function () {
      _origMonStart();
      StrokeCareStore.monitoring.active = true;
      StrokeCareStore.monitoring.paused = false;
      StrokeCareStore.monitoring.timer = 0;
      StrokeCareStore.monitoring.movements = 0;
      StrokeCareStore.monitoring.correct = 0;
      StrokeCareStore.monitoring.wrong = 0;
    };
  }

  const _origMonStop = window.handleMonStop;
  if (_origMonStop) {
    window.handleMonStop = async function () {
      await _origMonStop();
      StrokeCareStore.monitoring.active = false;
      StrokeCareStore.monitoring.paused = false;
      syncStateFromApp();
    };
  }

  const _origUpdateMonStats = window.updateMonStats;
  if (_origUpdateMonStats) {
    window.updateMonStats = function () {
      _origUpdateMonStats();
      // Sync monitoring stats ke Vue Store
      if (typeof monCorrect !== 'undefined') StrokeCareStore.monitoring.correct = monCorrect;
      if (typeof monWrong !== 'undefined') StrokeCareStore.monitoring.wrong = monWrong;
      if (typeof monMovements !== 'undefined') StrokeCareStore.monitoring.movements = monCorrect + (monWrong || 0);
      const total = StrokeCareStore.monitoring.correct + StrokeCareStore.monitoring.wrong;
      StrokeCareStore.monitoring.accuracy = total > 0
        ? Math.round((StrokeCareStore.monitoring.correct / total) * 100)
        : 0;
    };
  }

  // ── Periodic sync (fallback) — setiap 2 detik ──
  setInterval(syncStateFromApp, 2000);
}

/**
 * Salin state dari app.js global `state` ke Vue Store
 */
function syncStateFromApp() {
  if (typeof state !== 'undefined') {
    StrokeCareStore.user = state.user;
    StrokeCareStore.sessions = state.sessions || [];
    StrokeCareStore.schedules = state.schedules || [];
    StrokeCareStore.notifications = state.notifications || [];
    StrokeCareStore.patients = state.patients || [];
    StrokeCareStore.feedbacks = state.feedbacks || [];
  }
  if (typeof monTimer !== 'undefined') {
    StrokeCareStore.monitoring.timer = monTimer;
  }
  if (typeof monActive !== 'undefined') {
    StrokeCareStore.monitoring.active = monActive;
  }
}


// ═══════════════════════════════════════════════════════════
// 3. VUE EVENT BUS — Komunikasi antar komponen
// ═══════════════════════════════════════════════════════════

const VueEventBus = {
  _handlers: {},
  on(event, handler) {
    if (!this._handlers[event]) this._handlers[event] = [];
    this._handlers[event].push(handler);
  },
  off(event, handler) {
    if (!this._handlers[event]) return;
    this._handlers[event] = this._handlers[event].filter(h => h !== handler);
  },
  emit(event, ...args) {
    if (this._handlers[event]) {
      this._handlers[event].forEach(h => h(...args));
    }
  },
};


// ═══════════════════════════════════════════════════════════
// 4. VUE GLOBAL COMPONENTS
// ═══════════════════════════════════════════════════════════

/**
 * <sc-stat-card> — Komponen kartu statistik reusable
 * Props: title, value, subtitle, icon (html string)
 */
const ScStatCard = {
  props: {
    title: { type: String, default: '' },
    value: { type: [String, Number], default: '0' },
    subtitle: { type: String, default: '' },
    icon: { type: String, default: '' },
    color: { type: String, default: '#3b82f6' },
  },
  template: `
    <div class="stat-card" :style="{'border-top': '3px solid ' + color}">
      <div class="stat-card-header">
        <span class="stat-card-title">{{ title }}</span>
        <span class="stat-card-icon" v-html="icon"></span>
      </div>
      <div class="stat-card-value">{{ value }}</div>
      <div class="stat-card-sub" v-if="subtitle">{{ subtitle }}</div>
      <slot></slot>
    </div>
  `,
};

/**
 * <sc-progress-bar> — Progress bar dengan animasi
 * Props: value (0-100), color, height
 */
const ScProgressBar = {
  props: {
    value: { type: Number, default: 0 },
    color: { type: String, default: '#3b82f6' },
    height: { type: String, default: '8px' },
    showLabel: { type: Boolean, default: false },
  },
  computed: {
    clampedValue() { return Math.min(100, Math.max(0, this.value)); },
  },
  template: `
    <div class="vue-progress-wrapper">
      <div class="progress-bar" :style="{ height }">
        <div class="progress-fill"
             :style="{ width: clampedValue + '%', background: color, transition: 'width 0.5s ease' }">
        </div>
      </div>
      <span v-if="showLabel" class="vue-progress-label">{{ clampedValue }}%</span>
    </div>
  `,
};

/**
 * <sc-badge> — Badge/label reusable
 * Props: text, type (success|warning|error|info|default)
 */
const ScBadge = {
  props: {
    text: { type: String, default: '' },
    type: { type: String, default: 'default' },
  },
  computed: {
    badgeClass() {
      const map = {
        success: 'badge-active',
        warning: 'badge-warning',
        error: 'badge-error',
        info: 'badge-role',
        default: 'badge-outline',
      };
      return map[this.type] || map.default;
    },
  },
  template: `<span :class="badgeClass">{{ text }}</span>`,
};

/**
 * <sc-empty-state> — Placeholder konten kosong
 * Props: icon (html), title, subtitle
 */
const ScEmptyState = {
  props: {
    icon: { type: String, default: '' },
    title: { type: String, default: 'Tidak ada data' },
    subtitle: { type: String, default: '' },
  },
  template: `
    <div class="card">
      <div class="card-content text-center" style="padding:40px;">
        <div v-if="icon" style="margin-bottom:12px;color:#94a3b8;" v-html="icon"></div>
        <p style="color:#64748b;">{{ title }}</p>
        <p v-if="subtitle" style="font-size:13px;color:#94a3b8;margin-top:6px;">{{ subtitle }}</p>
        <slot></slot>
      </div>
    </div>
  `,
};

/**
 * <sc-modal> — Modal dialog reusable
 * Props: visible (boolean), title, subtitle
 * Events: @close
 */
const ScModal = {
  props: {
    visible: { type: Boolean, default: false },
    title: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    maxWidth: { type: String, default: '500px' },
  },
  emits: ['close'],
  template: `
    <div v-if="visible" class="modal-overlay" @click.self="$emit('close')">
      <div class="modal" :style="{ maxWidth }">
        <div class="modal-header">
          <div>
            <h3>{{ title }}</h3>
            <p v-if="subtitle">{{ subtitle }}</p>
          </div>
          <button class="btn-outline" @click="$emit('close')" style="padding:6px 12px;font-size:12px;">Tutup</button>
        </div>
        <slot></slot>
      </div>
    </div>
  `,
};

/**
 * <sc-toast-container> — Vue-managed toast overlay
 */
const ScToastContainer = {
  setup() {
    return { store: StrokeCareStore };
  },
  template: `
    <div class="vue-toast-overlay">
      <transition-group name="vue-toast">
        <div v-for="t in store.ui.toasts" :key="t.id"
             :class="'vue-toast vue-toast-' + t.type">
          {{ t.message }}
        </div>
      </transition-group>
    </div>
  `,
};

/**
 * <sc-loading-spinner> — Loading spinner
 */
const ScLoadingSpinner = {
  props: {
    size: { type: String, default: '32px' },
    color: { type: String, default: '#3b82f6' },
  },
  template: `
    <div class="vue-spinner" :style="{ width: size, height: size, borderColor: color + '33', borderTopColor: color }"></div>
  `,
};

/**
 * <sc-countdown> — Countdown / timer display
 */
const ScCountdown = {
  props: {
    seconds: { type: Number, default: 0 },
  },
  computed: {
    formatted() {
      const m = String(Math.floor(this.seconds / 60)).padStart(2, '0');
      const s = String(this.seconds % 60).padStart(2, '0');
      return `${m}:${s}`;
    },
  },
  template: `<span class="timer-display">{{ formatted }}</span>`,
};


// ═══════════════════════════════════════════════════════════
// 5. COMPUTED HELPERS — Derived reactive data
// ═══════════════════════════════════════════════════════════

const VueComputed = {
  /** Total sesi latihan */
  totalSessions: computed(() => StrokeCareStore.sessions.length),

  /** Rata-rata skor */
  averageScore: computed(() => {
    const s = StrokeCareStore.sessions;
    if (s.length === 0) return 0;
    return Math.round(s.reduce((acc, sess) => acc + (sess.score || 0), 0) / s.length);
  }),

  /** Sesi hari ini */
  todaySessions: computed(() => {
    const today = new Date().toISOString().split('T')[0];
    return StrokeCareStore.sessions.filter(s => s.date === today);
  }),

  /** Notifikasi belum dibaca */
  unreadNotifications: computed(() =>
    StrokeCareStore.notifications.filter(n => !n.read)
  ),

  /** Apakah user sudah login */
  isLoggedIn: computed(() => !!StrokeCareStore.user),

  /** Role user */
  userRole: computed(() => StrokeCareStore.user?.role || null),

  /** Monitoring accuracy */
  monitoringAccuracy: computed(() => {
    const m = StrokeCareStore.monitoring;
    const total = m.correct + m.wrong;
    return total > 0 ? Math.round((m.correct / total) * 100) : 0;
  }),
};


// ═══════════════════════════════════════════════════════════
// 6. VUE DIRECTIVES — Custom directives
// ═══════════════════════════════════════════════════════════

/**
 * v-tooltip — Menampilkan tooltip saat hover
 * Pemakaian: <button v-tooltip="'Teks tooltip'">Hover me</button>
 */
const vTooltip = {
  mounted(el, binding) {
    el.setAttribute('title', binding.value || '');
    el.style.cursor = 'pointer';
  },
  updated(el, binding) {
    el.setAttribute('title', binding.value || '');
  },
};

/**
 * v-animate-on-visible — Animasi fade-in saat elemen terlihat
 * Pemakaian: <div v-animate-on-visible>...</div>
 */
const vAnimateOnVisible = {
  mounted(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.1 });

    observer.observe(el);
  },
};


// ═══════════════════════════════════════════════════════════
// 7. VUE FILTERS / UTILS — Format helpers
// ═══════════════════════════════════════════════════════════

const VueFilters = {
  /** Format detik ke MM:SS */
  formatTime(seconds) {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  },

  /** Format tanggal ke locale Indonesia */
  formatDate(dateString) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
  },

  /** Format angka dengan separator ribuan */
  formatNumber(num) {
    return (num || 0).toLocaleString('id-ID');
  },

  /** Hitung usia dari tanggal lahir */
  calculateAge(dobString) {
    if (!dobString) return 0;
    const today = new Date();
    const birth = new Date(dobString);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age;
  },

  /** Score badge text */
  scoreBadge(score) {
    if (score >= 90) return 'Sangat Baik';
    if (score >= 75) return 'Baik';
    if (score >= 50) return 'Cukup';
    return 'Perlu Latihan';
  },

  /** Score badge type */
  scoreBadgeType(score) {
    if (score >= 90) return 'success';
    if (score >= 75) return 'info';
    if (score >= 50) return 'warning';
    return 'error';
  },
};


// ═══════════════════════════════════════════════════════════
// 8. VUE APP INSTANCE — Mount & Register
// ═══════════════════════════════════════════════════════════

const VueStrokeCare = createApp({
  setup() {
    return {
      store: StrokeCareStore,
      computed: VueComputed,
      filters: VueFilters,
      eventBus: VueEventBus,
    };
  },
  template: `
    <sc-toast-container />
  `,
});

// Register global components
VueStrokeCare.component('sc-stat-card', ScStatCard);
VueStrokeCare.component('sc-progress-bar', ScProgressBar);
VueStrokeCare.component('sc-badge', ScBadge);
VueStrokeCare.component('sc-empty-state', ScEmptyState);
VueStrokeCare.component('sc-modal', ScModal);
VueStrokeCare.component('sc-toast-container', ScToastContainer);
VueStrokeCare.component('sc-loading-spinner', ScLoadingSpinner);
VueStrokeCare.component('sc-countdown', ScCountdown);

// Register custom directives
VueStrokeCare.directive('tooltip', vTooltip);
VueStrokeCare.directive('animate-on-visible', vAnimateOnVisible);

// Provide store globally ke semua komponen
VueStrokeCare.provide('store', StrokeCareStore);
VueStrokeCare.provide('computed', VueComputed);
VueStrokeCare.provide('filters', VueFilters);
VueStrokeCare.provide('eventBus', VueEventBus);


// ═══════════════════════════════════════════════════════════
// 9. MOUNT & INIT
// ═══════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  // ── 1. Tambah class penanda ke body ──
  document.body.classList.add('vue-enhanced');

  // ── 2. Buat elemen mount point untuk Vue ──
  const vueRoot = document.createElement('div');
  vueRoot.id = 'vue-root';
  document.body.appendChild(vueRoot);

  // ── 3. Mount Vue app ──
  VueStrokeCare.mount('#vue-root');

  // ── 4. Inisialisasi bridge ──
  setTimeout(() => {
    initStateBridge();
    syncStateFromApp();
    console.log('[Vue] StrokeCare Vue 3 Integration aktif ✓');
  }, 100);

  // ── 5. Scroll-in animation (IntersectionObserver) ──
  function applyScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('vue-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    const targets = document.querySelectorAll(
      '.card:not(.vue-fade-up), .stat-card:not(.vue-fade-up), .feedback-item:not(.vue-fade-up), .notif-item:not(.vue-fade-up)'
    );
    targets.forEach((el, i) => {
      el.classList.add('vue-fade-up');
      // Stagger delay (max 6 levels)
      const stagger = Math.min(i % 6 + 1, 6);
      el.classList.add('vue-stagger-' + stagger);
      observer.observe(el);
    });
  }

  // Jalankan setelah app.js selesai render awal
  setTimeout(applyScrollAnimations, 500);

  // ── 6. Button ripple effect (event delegation) ──
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-primary, .btn-outline');
    if (!btn) return;

    // Pastikan button punya position relative (sudah di CSS)
    const ripple = document.createElement('span');
    ripple.classList.add('vue-ripple');

    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });

  // ── 7. MutationObserver — animasi elemen baru ──
  const bodyObserver = new MutationObserver(() => {
    const newCards = document.querySelectorAll(
      '.card:not(.vue-fade-up), .stat-card:not(.vue-fade-up), .feedback-item:not(.vue-fade-up)'
    );
    if (newCards.length > 0) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('vue-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });

      newCards.forEach((el, i) => {
        el.classList.add('vue-fade-up');
        el.classList.add('vue-stagger-' + Math.min((i % 6) + 1, 6));
        obs.observe(el);
      });
    }
  });

  bodyObserver.observe(document.body, { childList: true, subtree: true });
});


// ═══════════════════════════════════════════════════════════
// 10. EXPOSE GLOBALS — Agar bisa diakses dari console / file lain
// ═══════════════════════════════════════════════════════════

window.VueStrokeCare = VueStrokeCare;
window.StrokeCareStore = StrokeCareStore;
window.VueComputed = VueComputed;
window.VueFilters = VueFilters;
window.VueEventBus = VueEventBus;