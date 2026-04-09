import { currentUser, doctor, badges, notificationSettings, protocol } from '../data/mockData.js';
import { BottomNav } from '../components/BottomNav.js';

export function ProfileScreen(activeTab = 'info') {
  const pct = Math.round((currentUser.points / currentUser.nextLevelPoints) * 100);

  const badgeColors = {
    teal: { bg: '#E1F5EE', stroke: '#0F6E56' },
    amber: { bg: '#FAEEDA', stroke: '#854F0B' },
    purple: { bg: '#EEEDFE', stroke: '#534AB7' },
    green: { bg: '#EAF3DE', stroke: '#3B6D11' },
    coral: { bg: '#FAECE7', stroke: '#993C1D' },
  };

  const badgeIcons = {
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><polyline points="16 2 16 8 12 6 8 8 8 2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>',
  };

  return `
    <div class="screen active" id="screen-profile">
      <div class="status-bar">
        <span>09:41</span>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="var(--ink)"><rect x="0" y="10" width="3" height="6" rx="1"/><rect x="4.5" y="7" width="3" height="9" rx="1"/><rect x="9" y="4" width="3" height="12" rx="1"/><rect x="13.5" y="1" width="2.5" height="15" rx="1"/></svg>
      </div>

      <!-- Profil üst kısmı (sabit) -->
      <div style="background:var(--white);padding:16px 20px 0;flex-shrink:0;">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:16px;">
          <div style="position:relative;">
            <div class="avatar" style="width:68px;height:68px;background:${currentUser.avatarColor};font-size:24px;">${currentUser.initials}</div>
            <div style="position:absolute;bottom:0;right:0;width:22px;height:22px;border-radius:50%;background:var(--teal);border:2.5px solid var(--white);display:flex;align-items:center;justify-content:center;">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </div>
          </div>
          <div>
            <div style="font-size:18px;font-weight:600;color:var(--ink);margin-bottom:3px;">${currentUser.name}</div>
            <div style="font-size:12px;color:var(--teal);font-weight:500;cursor:pointer;display:flex;align-items:center;gap:4px;margin-bottom:6px;" onclick="app.navigate('doctor-profile')">
              ${doctor.name} · ${doctor.primary}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
            <span class="badge-chip badge-teal">Aktif protokol</span>
          </div>
        </div>
        <!-- Seviye barı -->
        <div style="background:var(--cream-dark);border-radius:12px;padding:12px 14px;margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
            <span style="font-size:12px;font-weight:500;color:var(--ink);">Seviye ${currentUser.level} — ${currentUser.levelName}</span>
            <span style="font-size:11px;color:var(--ink-soft);">${currentUser.points} / ${currentUser.nextLevelPoints}</span>
          </div>
          <div style="height:5px;background:var(--border);border-radius:3px;overflow:hidden;margin-bottom:4px;">
            <div style="height:100%;background:var(--teal);border-radius:3px;width:${pct}%;"></div>
          </div>
          <div style="font-size:10px;color:var(--ink-ghost);">Seviye ${currentUser.level + 1} için ${currentUser.nextLevelPoints - currentUser.points} puan daha</div>
        </div>
        <!-- Mini istatistikler -->
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:14px;">
          <div style="background:var(--cream-dark);border-radius:10px;padding:10px 8px;text-align:center;">
            <div style="font-size:18px;font-weight:600;color:var(--ink);line-height:1;">${currentUser.points}</div>
            <div style="font-size:10px;color:var(--ink-soft);margin-top:3px;">Puan</div>
          </div>
          <div style="background:var(--cream-dark);border-radius:10px;padding:10px 8px;text-align:center;">
            <div style="font-size:18px;font-weight:600;color:var(--ink);line-height:1;">${currentUser.streak}🔥</div>
            <div style="font-size:10px;color:var(--ink-soft);margin-top:3px;">Seri</div>
          </div>
          <div style="background:var(--cream-dark);border-radius:10px;padding:10px 8px;text-align:center;">
            <div style="font-size:18px;font-weight:600;color:var(--ink);line-height:1;">${currentUser.totalTasks}</div>
            <div style="font-size:10px;color:var(--ink-soft);margin-top:3px;">Görev</div>
          </div>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${activeTab === 'info' ? 'active' : ''}" onclick="app.navigate('profile', 'info')">Bilgilerim</button>
        <button class="tab-btn ${activeTab === 'badges' ? 'active' : ''}" onclick="app.navigate('profile', 'badges')">Rozetler</button>
        <button class="tab-btn ${activeTab === 'settings' ? 'active' : ''}" onclick="app.navigate('profile', 'settings')">Ayarlar</button>
      </div>

      <div class="scroll-area">

        <!-- BİLGİLERİM -->
        ${activeTab === 'info' ? `
          <div class="card" style="margin-top:12px;">
            <div class="card-header"><div class="card-title">Kişisel bilgiler</div><div class="card-action">Düzenle</div></div>
            <div class="info-row"><span class="info-label">Ad soyad</span><span class="info-value">${currentUser.name}</span></div>
            <div class="info-row"><span class="info-label">Doğum tarihi</span><span class="info-value">${currentUser.birthDate}</span></div>
            <div class="info-row"><span class="info-label">Cinsiyet</span><span class="info-value">${currentUser.gender}</span></div>
            <div class="info-row"><span class="info-label">Telefon</span><span class="info-value">${currentUser.phone}</span></div>
            <div class="info-row"><span class="info-label">E-posta</span><span class="info-value">${currentUser.email}</span></div>
            <div class="info-row"><span class="info-label">Şehir</span><span class="info-value">${currentUser.city}</span></div>
          </div>
          <div class="card">
            <div class="card-header"><div class="card-title">Sağlık bilgileri</div><div class="card-action">Düzenle</div></div>
            <div class="info-row"><span class="info-label">Boy / Kilo</span><span class="info-value">${currentUser.height} · ${currentUser.weight}</span></div>
            <div class="info-row"><span class="info-label">Kan grubu</span><span class="info-value">${currentUser.bloodType}</span></div>
            <div class="info-row"><span class="info-label">Kronik hastalık</span><span class="info-value">${currentUser.chronicDisease}</span></div>
            <div class="info-row"><span class="info-label">Alerji</span><span class="info-value" style="${!currentUser.allergy ? 'color:var(--ink-ghost);font-style:italic;' : ''}">${currentUser.allergy || 'Belirtilmemiş'}</span></div>
            <div class="info-row"><span class="info-label">Kullanılan ilaçlar</span><span class="info-value">${currentUser.medications}</span></div>
          </div>
          <!-- Doktorum -->
          <div class="card">
            <div class="card-header"><div class="card-title">Doktorum</div></div>
            <div style="padding:14px 16px;">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                <div class="avatar" style="width:46px;height:46px;background:${doctor.avatarColor};font-size:15px;">${doctor.initials}</div>
                <div>
                  <div style="font-size:14px;font-weight:500;color:var(--teal);cursor:pointer;display:flex;align-items:center;gap:4px;" onclick="app.navigate('doctor-profile')">
                    ${doctor.name}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                  </div>
                  <div style="font-size:12px;color:var(--ink-soft);margin-top:2px;">${doctor.primary} · ${doctor.specialties[0]}</div>
                </div>
              </div>
              <div style="display:flex;gap:8px;">
                <button onclick="app.navigate('appointments')" style="flex:1;padding:9px;border-radius:12px;border:none;background:var(--teal);color:#fff;font-size:12px;font-family:var(--font-sans);font-weight:500;cursor:pointer;">Randevu al</button>
                <button style="flex:1;padding:9px;border-radius:12px;border:none;background:var(--cream-dark);color:var(--ink-soft);font-size:12px;font-family:var(--font-sans);cursor:pointer;">Mesaj gönder</button>
              </div>
            </div>
          </div>
          <!-- Aktif protokol -->
          <div class="card" style="margin-bottom:12px;">
            <div class="card-header"><div class="card-title">Aktif protokol</div></div>
            <div style="padding:12px 16px;">
              <div style="font-size:13px;font-weight:500;color:var(--ink);margin-bottom:3px;">${protocol.name}</div>
              <div style="font-size:12px;color:var(--ink-soft);margin-bottom:10px;">Hafta ${protocol.week} / ${protocol.totalWeeks}</div>
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="flex:1;height:6px;background:var(--cream-dark);border-radius:3px;overflow:hidden;">
                  <div style="height:100%;background:var(--teal);border-radius:3px;width:${protocol.progress}%;"></div>
                </div>
                <span style="font-size:12px;font-weight:600;color:var(--teal);">%${protocol.progress}</span>
              </div>
            </div>
          </div>
        ` : ''}

        <!-- ROZETLER -->
        ${activeTab === 'badges' ? `
          <div style="font-size:11px;font-weight:600;color:var(--ink-ghost);letter-spacing:.5px;padding:14px 20px 8px;">KAZANILAN ROZETLER</div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:0 16px;">
            ${badges.filter(b => b.unlocked).map(b => {
              const c = badgeColors[b.color] || badgeColors.teal;
              return `<div style="background:var(--white);border:0.5px solid var(--border);border-radius:14px;padding:12px 8px;text-align:center;">
                <div style="width:44px;height:44px;border-radius:50%;background:${c.bg};display:flex;align-items:center;justify-content:center;margin:0 auto 8px;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c.stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${badgeIcons[b.icon]}</svg>
                </div>
                <div style="font-size:10px;font-weight:500;color:var(--ink);margin-bottom:2px;">${b.name}</div>
                <div style="font-size:9px;color:var(--ink-soft);">${b.desc}</div>
              </div>`;
            }).join('')}
          </div>
          <div style="font-size:11px;font-weight:600;color:var(--ink-ghost);letter-spacing:.5px;padding:14px 20px 8px;">KİLİTLİ ROZETLER</div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:0 16px 12px;">
            ${badges.filter(b => !b.unlocked).map(b => {
              const c = badgeColors[b.color] || badgeColors.teal;
              return `<div style="background:var(--white);border:0.5px solid var(--border);border-radius:14px;padding:12px 8px;text-align:center;opacity:.4;">
                <div style="width:44px;height:44px;border-radius:50%;background:${c.bg};display:flex;align-items:center;justify-content:center;margin:0 auto 8px;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c.stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${badgeIcons[b.icon]}</svg>
                </div>
                <div style="font-size:10px;font-weight:500;color:var(--ink);margin-bottom:2px;">${b.name}</div>
                <div style="font-size:9px;color:var(--ink-soft);">${b.desc}</div>
              </div>`;
            }).join('')}
          </div>
        ` : ''}

        <!-- AYARLAR -->
        ${activeTab === 'settings' ? `
          <div style="font-size:10px;font-weight:600;color:var(--ink-ghost);letter-spacing:.5px;padding:14px 20px 6px;">HESAP</div>
          <div class="card">
            <div class="info-row" style="cursor:pointer;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:34px;height:34px;border-radius:10px;background:var(--teal-light);display:flex;align-items:center;justify-content:center;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </div>
                <div><div style="font-size:13px;color:var(--ink);">Profili düzenle</div><div style="font-size:11px;color:var(--ink-ghost);margin-top:1px;">Ad, fotoğraf, iletişim</div></div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink-ghost)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
            <div class="info-row" style="cursor:pointer;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:34px;height:34px;border-radius:10px;background:var(--teal-light);display:flex;align-items:center;justify-content:center;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <div style="font-size:13px;color:var(--ink);">Şifre değiştir</div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink-ghost)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
          </div>

          <div style="font-size:10px;font-weight:600;color:var(--ink-ghost);letter-spacing:.5px;padding:14px 20px 6px;">BİLDİRİMLER</div>
          <div class="card">
            ${[
              { key: 'taskReminders', label: 'Görev hatırlatıcıları', icon: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0' },
              { key: 'appointmentNotifs', label: 'Randevu bildirimleri', icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' },
              { key: 'pointBadgeNotifs', label: 'Puan & rozet bildirimleri', icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' },
              { key: 'doctorMessages', label: 'Doktor mesajları', icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' },
            ].map(s => `
              <div class="info-row">
                <div style="display:flex;align-items:center;gap:12px;">
                  <div style="width:34px;height:34px;border-radius:10px;background:#FAEEDA;display:flex;align-items:center;justify-content:center;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#854F0B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${s.icon}"/></svg>
                  </div>
                  <div style="font-size:13px;color:var(--ink);">${s.label}</div>
                </div>
                <button class="toggle ${notificationSettings[s.key] ? 'on' : ''}" onclick="app.toggleNotif('${s.key}', this)">
                  <div class="toggle-knob"></div>
                </button>
              </div>
            `).join('')}
          </div>

          <div style="font-size:10px;font-weight:600;color:var(--ink-ghost);letter-spacing:.5px;padding:14px 20px 6px;">GİZLİLİK</div>
          <div class="card">
            <div class="info-row" style="cursor:pointer;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:34px;height:34px;border-radius:10px;background:#E6F1FB;display:flex;align-items:center;justify-content:center;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#185FA5" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <div style="font-size:13px;color:var(--ink);">KVKK & Gizlilik Politikası</div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink-ghost)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
          </div>

          <div class="card" style="margin-bottom:12px;">
            <div class="info-row" style="cursor:pointer;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:34px;height:34px;border-radius:10px;background:#FEE2E2;display:flex;align-items:center;justify-content:center;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#991B1B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                </div>
                <div style="font-size:13px;font-weight:500;color:#991B1B;">Çıkış yap</div>
              </div>
            </div>
          </div>
        ` : ''}

      </div>
      ${BottomNav('profile')}
    </div>
  `;
}
