import { DashboardScreen } from './screens/Dashboard.js';
import { AppointmentsScreen } from './screens/Appointments.js';
import { ProgressScreen } from './screens/Progress.js';
import { ProfileScreen } from './screens/Profile.js';
import { DoctorProfileScreen } from './screens/DoctorProfile.js';
import { tasks, doctor } from './data/mockData.js';

// ── APP STATE ──
const state = {
  currentScreen: 'dashboard',
  prevScreen: null,
  appointmentsTab: 'upcoming',
  profileTab: 'info',
  doctorProfileTab: 'about',
  tasks: [...tasks],
  myReview: null,
  isEditingReview: false,
  selectedApptDay: null,
  selectedApptTime: null,
  seansType: 'klinik',
  notifSettings: {
    taskReminders: true,
    appointmentNotifs: true,
    pointBadgeNotifs: true,
    doctorMessages: true,
  },
};

// ── RENDER ──
function render() {
  const app = document.getElementById('app');
  let html = `<div class="phone-shell">`;

  switch (state.currentScreen) {
    case 'dashboard':
      html += DashboardScreen();
      break;
    case 'appointments':
      html += AppointmentsScreen(state.appointmentsTab);
      break;
    case 'progress':
      html += ProgressScreen();
      break;
    case 'profile':
      html += ProfileScreen(state.profileTab);
      break;
    case 'doctor-profile':
      html += DoctorProfileScreen(state.doctorProfileTab, state.myReview, state.isEditingReview);
      break;
    default:
      html += DashboardScreen();
  }

  html += `<div class="toast" id="toast"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg><span id="toast-txt"></span></div>`;
  html += `</div>`;
  app.innerHTML = html;

  // Randevu takvim state geri yükle
  if (state.currentScreen === 'doctor-profile' && state.doctorProfileTab === 'appointment') {
    restoreApptState();
  }
}

// ── NAVİGASYON ──
window.app = {
  navigate(screen, param) {
    state.prevScreen = state.currentScreen;
    if (screen === 'appointments') state.appointmentsTab = param || 'upcoming';
    if (screen === 'profile') state.profileTab = param || 'info';
    if (screen === 'doctor-profile') {
      state.doctorProfileTab = param || 'about';
      state.selectedApptDay = null;
      state.selectedApptTime = null;
    }
    state.currentScreen = screen;
    render();
    window.scrollTo(0, 0);
  },

  goBack() {
    const prev = state.prevScreen || 'profile';
    state.currentScreen = prev;
    state.prevScreen = null;
    render();
  },

  toggleTask(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (task) {
      task.done = !task.done;
      render();
      if (task.done) showToast(`+${task.points} puan kazandınız!`);
    }
  },

  toggleNotif(key, btn) {
    state.notifSettings[key] = !state.notifSettings[key];
    btn.classList.toggle('on', state.notifSettings[key]);
  },

  showApptDetail(id) {
    showToast('Randevu detayı yakında');
  },

  selectSeansType(type) {
    state.seansType = type;
    const klinik = document.getElementById('btn-klinik');
    const online = document.getElementById('btn-online');
    if (!klinik || !online) return;
    if (type === 'klinik') {
      klinik.style.cssText = 'flex:1;padding:10px;border-radius:12px;border:none;background:var(--teal);color:#fff;font-size:13px;font-family:var(--font-sans);font-weight:500;cursor:pointer;';
      online.style.cssText = 'flex:1;padding:10px;border-radius:12px;border:1px solid var(--border);background:none;color:var(--ink-soft);font-size:13px;font-family:var(--font-sans);cursor:pointer;';
    } else {
      online.style.cssText = 'flex:1;padding:10px;border-radius:12px;border:none;background:var(--teal);color:#fff;font-size:13px;font-family:var(--font-sans);font-weight:500;cursor:pointer;';
      klinik.style.cssText = 'flex:1;padding:10px;border-radius:12px;border:1px solid var(--border);background:none;color:var(--ink-soft);font-size:13px;font-family:var(--font-sans);cursor:pointer;';
    }
  },

  selectApptDay(day, available, past) {
    if (!available || past) return;
    state.selectedApptDay = day;
    state.selectedApptTime = null;

    // Tüm günleri resetle
    document.querySelectorAll('[data-day]').forEach(el => {
      const d = parseInt(el.dataset.day);
      const av = doctor.availableDays.includes(d);
      const p = d < 27;
      el.style.background = av && !p ? (d === day ? 'var(--teal)' : 'var(--cream-dark)') : 'transparent';
      el.style.color = av && !p ? (d === day ? '#fff' : 'var(--ink)') : 'var(--ink-ghost)';
      el.style.fontWeight = d === day ? '600' : '400';
    });

    const months = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
    const dateStr = `${day} ${months[2]} 2026`;
    document.getElementById('sel-date-txt').textContent = dateStr;
    document.getElementById('slot-label').textContent = `${dateStr} — Müsait saatler`;

    renderSlots();
    document.getElementById('slot-section').style.display = 'block';
  },

  selectApptTime(time) {
    if (doctor.fullSlots.includes(time)) return;
    state.selectedApptTime = time;
    document.getElementById('sel-time-txt').textContent = time;
    const btn = document.getElementById('confirm-btn');
    btn.disabled = false;
    btn.style.opacity = '1';
    renderSlots();
  },

  confirmAppt() {
    showToast('Randevu talebiniz alındı ✓');
    state.selectedApptDay = null;
    state.selectedApptTime = null;
    state.currentScreen = 'appointments';
    state.appointmentsTab = 'upcoming';
    render();
  },

  showReviewForm() {
    const overlay = document.createElement('div');
    overlay.id = 'review-overlay';
    overlay.style.cssText = 'position:absolute;inset:0;background:rgba(0,0,0,.5);z-index:200;display:flex;align-items:flex-end;justify-content:center;';
    
    let formStar = 0;
    overlay.innerHTML = `
      <div style="background:var(--white);border-radius:20px 20px 0 0;width:100%;padding:20px;">
        <div style="width:36px;height:4px;background:var(--border);border-radius:2px;margin:0 auto 16px;"></div>
        <div style="font-size:16px;font-weight:600;color:var(--ink);margin-bottom:4px;">Dr. Kerem Aydın için yorum</div>
        <div style="font-size:12px;color:var(--ink-soft);margin-bottom:16px;">Deneyiminiz diğer hastalara rehber olacak</div>
        <div style="font-size:12px;font-weight:500;color:var(--ink-soft);margin-bottom:8px;">Puanınız</div>
        <div style="display:flex;gap:8px;margin-bottom:16px;" id="form-stars">
          ${[1,2,3,4,5].map(i => `<span onclick="setFormStar(${i})" style="font-size:32px;color:var(--border);cursor:pointer;transition:color .1s;" data-star="${i}">★</span>`).join('')}
        </div>
        <div style="font-size:12px;font-weight:500;color:var(--ink-soft);margin-bottom:6px;">Yorumunuz</div>
        <textarea id="review-text" style="width:100%;border:0.5px solid var(--border);border-radius:12px;padding:12px;font-size:13px;font-family:var(--font-sans);outline:none;resize:none;min-height:100px;line-height:1.6;" placeholder="Tedavi süreciniz hakkında düşüncelerinizi yazın..."></textarea>
        <div style="display:flex;gap:8px;margin-top:12px;">
          <button onclick="document.getElementById('review-overlay').remove()" style="flex:1;padding:12px;border-radius:12px;border:none;background:var(--cream-dark);color:var(--ink-soft);font-size:13px;font-family:var(--font-sans);cursor:pointer;">Vazgeç</button>
          <button onclick="app.saveReview()" style="flex:2;padding:12px;border-radius:12px;border:none;background:var(--teal);color:#fff;font-size:13px;font-family:var(--font-sans);font-weight:600;cursor:pointer;">Yorumu kaydet</button>
        </div>
      </div>
    `;

    window.setFormStar = (n) => {
      formStar = n;
      overlay._starValue = n;
      document.querySelectorAll('#form-stars [data-star]').forEach(s => {
        s.style.color = parseInt(s.dataset.star) <= n ? '#B8975A' : 'var(--border)';
      });
    };

    document.querySelector('.phone-shell').appendChild(overlay);
    overlay._starValue = 0;
  },

  saveReview() {
    const overlay = document.getElementById('review-overlay');
    const stars = overlay._starValue || 0;
    const text = document.getElementById('review-text').value.trim();
    if (!stars || !text) { showToast('Puan ve yorum giriniz'); return; }
    state.myReview = { stars, text };
    overlay.remove();
    render();
    showToast('Yorumunuz kaydedildi ✓');
  },

  editReview() {
    state.myReview = null;
    this.showReviewForm();
  },
};

// ── SLOT RENDER ──
function renderSlots() {
  const grid = document.getElementById('slot-grid');
  if (!grid) return;
  grid.innerHTML = doctor.availableSlots.map(s => {
    const full = doctor.fullSlots.includes(s);
    const sel = state.selectedApptTime === s;
    return `<div onclick="app.selectApptTime('${s}')" style="
      padding:8px 4px;border-radius:10px;
      border:0.5px solid ${full ? 'var(--border)' : sel ? 'var(--teal)' : 'var(--border)'};
      background:${full ? 'var(--cream-dark)' : sel ? 'var(--teal)' : 'none'};
      color:${full ? 'var(--ink-ghost)' : sel ? '#fff' : 'var(--ink)'};
      font-size:12px;text-align:center;
      cursor:${full ? 'not-allowed' : 'pointer'};
      ${full ? 'text-decoration:line-through;' : ''}
    ">${s}</div>`;
  }).join('');
}

function restoreApptState() {
  if (state.selectedApptDay) {
    app.selectApptDay(state.selectedApptDay, true, false);
  }
}

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  document.getElementById('toast-txt').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ── SERVICE WORKER ──
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js').catch(() => {});
}

// ── BAŞLAT ──
render();
