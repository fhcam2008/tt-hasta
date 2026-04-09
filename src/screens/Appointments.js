import { appointments, doctor } from '../data/mockData.js';
import { BottomNav } from '../components/BottomNav.js';

export function AppointmentsScreen(activeTab = 'upcoming') {
  const upcoming = appointments.filter(a => a.status === 'upcoming').sort((a, b) => a.dateTs - b.dateTs);
  const completed = appointments.filter(a => a.status === 'completed').sort((a, b) => b.dateTs - a.dateTs);

  function apptCard(apt, isUpcoming) {
    return `
      <div style="background:var(--white);border:0.5px solid var(--border);border-radius:16px;margin:10px 16px 0;overflow:hidden;cursor:pointer;" 
           onclick="app.showApptDetail('${apt.id}')">
        <div style="display:flex;align-items:center;gap:12px;padding:14px 16px;">
          <div style="width:48px;height:48px;border-radius:14px;background:${isUpcoming ? 'var(--teal-pale)' : 'var(--cream-dark)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${isUpcoming ? 'var(--teal)' : 'var(--ink-ghost)'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              ${apt.type === 'klinik' ? '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>' : '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>'}
            </svg>
          </div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:14px;font-weight:600;color:var(--ink);margin-bottom:3px;">${apt.date} · ${apt.time}</div>
            <div style="font-size:12px;color:var(--ink-soft);margin-bottom:6px;">${apt.doctorName}</div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="badge-chip ${apt.type === 'klinik' ? 'badge-teal' : 'badge-aktif'}">${apt.type === 'klinik' ? 'Klinik' : 'Online'}</span>
              <span style="font-size:11px;color:var(--ink-ghost);">${apt.duration} dk</span>
              ${!isUpcoming ? '<span style="font-size:11px;color:var(--green);">✓ Tamamlandı</span>' : ''}
            </div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink-ghost)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </div>
        ${isUpcoming ? `
        <div style="padding:10px 16px;border-top:0.5px solid var(--border);display:flex;gap:8px;">
          <button onclick="event.stopPropagation();" style="flex:1;padding:9px;border-radius:10px;border:0.5px solid var(--border);background:none;font-size:12px;font-family:var(--font-sans);color:var(--ink-soft);cursor:pointer;">İptal et</button>
          <button onclick="event.stopPropagation();" style="flex:2;padding:9px;border-radius:10px;border:none;background:var(--teal);color:#fff;font-size:12px;font-family:var(--font-sans);font-weight:500;cursor:pointer;">Randevuya katıl</button>
        </div>
        ` : ''}
      </div>
    `;
  }

  return `
    <div class="screen active" id="screen-appointments">
      <div class="status-bar">
        <span>09:41</span>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="var(--ink)"><rect x="0" y="10" width="3" height="6" rx="1"/><rect x="4.5" y="7" width="3" height="9" rx="1"/><rect x="9" y="4" width="3" height="12" rx="1"/><rect x="13.5" y="1" width="2.5" height="15" rx="1"/></svg>
      </div>
      <div class="screen-header">
        <div class="header-row">
          <div class="header-title">Randevularım</div>
          <button onclick="app.navigate('doctor-profile')" style="background:var(--teal);border:none;border-radius:10px;padding:7px 14px;color:#fff;font-size:12px;font-family:var(--font-sans);font-weight:500;cursor:pointer;">+ Randevu al</button>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${activeTab === 'upcoming' ? 'active' : ''}" onclick="app.navigate('appointments', 'upcoming')">Yaklaşan (${upcoming.length})</button>
        <button class="tab-btn ${activeTab === 'completed' ? 'active' : ''}" onclick="app.navigate('appointments', 'completed')">Geçmiş (${completed.length})</button>
      </div>

      <div class="scroll-area">
        ${activeTab === 'upcoming' ? (
          upcoming.length > 0
            ? upcoming.map(a => apptCard(a, true)).join('')
            : `<div style="text-align:center;padding:60px 32px;color:var(--ink-ghost);">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--ink-ghost)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom:12px;"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                <div style="font-size:14px;margin-bottom:8px;">Yaklaşan randevunuz yok</div>
                <button onclick="app.navigate('doctor-profile')" style="padding:10px 20px;border-radius:10px;border:none;background:var(--teal);color:#fff;font-size:13px;font-family:var(--font-sans);font-weight:500;cursor:pointer;">Randevu al</button>
              </div>`
        ) : completed.map(a => apptCard(a, false)).join('')}
        <div style="height:12px;"></div>
      </div>
      ${BottomNav('appointments')}
    </div>
  `;
}
