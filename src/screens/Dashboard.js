import { currentUser, appointments, tasks, doctor, protocol } from '../data/mockData.js';
import { BottomNav } from '../components/BottomNav.js';

export function DashboardScreen() {
  const upcoming = appointments.filter(a => a.status === 'upcoming').sort((a, b) => a.dateTs - b.dateTs)[0];
  const completedTasks = tasks.filter(t => t.done).length;
  const totalTasks = tasks.length;
  const progressPct = Math.round((completedTasks / totalTasks) * 100);

  return `
    <div class="screen active" id="screen-dashboard">
      <div class="status-bar">
        <span>09:41</span>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="var(--ink)">
          <rect x="0" y="10" width="3" height="6" rx="1"/>
          <rect x="4.5" y="7" width="3" height="9" rx="1"/>
          <rect x="9" y="4" width="3" height="12" rx="1"/>
          <rect x="13.5" y="1" width="2.5" height="15" rx="1"/>
        </svg>
      </div>

      <div class="screen-header">
        <div class="header-row">
          <div>
            <div class="header-title">Merhaba, Ayşe 👋</div>
            <div class="header-sub">Bugün nasılsın?</div>
          </div>
          <div class="avatar" style="width:40px;height:40px;background:${currentUser.avatarColor};font-size:14px;">${currentUser.initials}</div>
        </div>
      </div>

      <div class="scroll-area">

        <!-- Randevu geri sayımı -->
        ${upcoming ? `
        <div style="margin:16px 16px 0;background:linear-gradient(135deg,#0D9488,#0A7A70);border-radius:20px;padding:18px;color:#fff;cursor:pointer;" onclick="app.navigate('appointments')">
          <div style="font-size:11px;opacity:.7;margin-bottom:6px;letter-spacing:1px;">YAKLAŞAN RANDEVU</div>
          <div style="font-size:18px;font-weight:600;margin-bottom:4px;">${upcoming.date} · ${upcoming.time}</div>
          <div style="font-size:13px;opacity:.8;margin-bottom:12px;">${upcoming.doctorName} · ${upcoming.type === 'klinik' ? 'Klinik' : 'Online'}</div>
          <div style="background:rgba(255,255,255,.15);border-radius:8px;padding:8px 12px;display:flex;align-items:center;gap:8px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span style="font-size:12px;">Randevuya ${Math.ceil((upcoming.dateTs - 20260110) / 1)} gün kaldı</span>
          </div>
        </div>
        ` : ''}

        <!-- Puan & Seviye -->
        <div class="card" style="margin-top:16px;">
          <div class="card-body" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;text-align:center;">
            <div style="background:var(--cream-dark);border-radius:12px;padding:12px 8px;">
              <div style="font-size:22px;font-weight:600;color:var(--ink);line-height:1;">${currentUser.points}</div>
              <div style="font-size:10px;color:var(--ink-soft);margin-top:3px;">Puan</div>
              <div style="font-size:10px;color:var(--teal);margin-top:2px;">+30 bugün</div>
            </div>
            <div style="background:var(--cream-dark);border-radius:12px;padding:12px 8px;">
              <div style="font-size:22px;font-weight:600;color:var(--ink);line-height:1;">${currentUser.streak}🔥</div>
              <div style="font-size:10px;color:var(--ink-soft);margin-top:3px;">Gün serisi</div>
              <div style="font-size:10px;color:var(--teal);margin-top:2px;">Rekor!</div>
            </div>
            <div style="background:var(--cream-dark);border-radius:12px;padding:12px 8px;">
              <div style="font-size:22px;font-weight:600;color:var(--ink);line-height:1;">${currentUser.totalTasks}</div>
              <div style="font-size:10px;color:var(--ink-soft);margin-top:3px;">Görev</div>
              <div style="font-size:10px;color:var(--teal);margin-top:2px;">%${currentUser.successRate} başarı</div>
            </div>
          </div>
          <!-- Seviye barı -->
          <div style="padding:0 16px 14px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
              <span style="font-size:12px;font-weight:500;color:var(--ink);">Seviye ${currentUser.level} — ${currentUser.levelName}</span>
              <span style="font-size:11px;color:var(--ink-soft);">${currentUser.points} / ${currentUser.nextLevelPoints}</span>
            </div>
            <div style="height:6px;background:var(--cream-dark);border-radius:3px;overflow:hidden;">
              <div style="height:100%;background:var(--teal);border-radius:3px;width:${Math.round((currentUser.points / currentUser.nextLevelPoints) * 100)}%;"></div>
            </div>
            <div style="font-size:10px;color:var(--ink-ghost);margin-top:4px;">Seviye ${currentUser.level + 1} için ${currentUser.nextLevelPoints - currentUser.points} puan daha</div>
          </div>
        </div>

        <!-- Günlük görevler -->
        <div class="card" style="margin-top:12px;">
          <div class="card-header">
            <div class="card-title">Bugünkü görevler</div>
            <div style="font-size:12px;color:var(--ink-soft);">${completedTasks}/${totalTasks} tamamlandı</div>
          </div>
          <!-- İlerleme barı -->
          <div style="padding:8px 16px 4px;">
            <div style="height:4px;background:var(--cream-dark);border-radius:2px;overflow:hidden;">
              <div style="height:100%;background:var(--teal);border-radius:2px;width:${progressPct}%;transition:width .3s;"></div>
            </div>
          </div>
          ${tasks.map(task => `
            <div class="info-row" style="cursor:pointer;" onclick="app.toggleTask('${task.id}')">
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="width:20px;height:20px;border-radius:6px;border:1.5px solid ${task.done ? 'var(--teal)' : 'var(--border)'};background:${task.done ? 'var(--teal)' : 'none'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                  ${task.done ? '<svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="2 6 5 9 10 3"/></svg>' : ''}
                </div>
                <span style="font-size:13px;color:${task.done ? 'var(--ink-ghost)' : 'var(--ink)'};text-decoration:${task.done ? 'line-through' : 'none'};">${task.name}</span>
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                <span style="font-size:10px;color:var(--ink-ghost);">${task.freq}</span>
                <span style="font-size:11px;color:var(--teal);font-weight:500;">+${task.points}</span>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Protokol -->
        <div class="card" style="margin-top:12px;margin-bottom:12px;">
          <div class="card-header">
            <div class="card-title">Aktif protokol</div>
            <div class="card-action">Detay</div>
          </div>
          <div class="card-body">
            <div style="font-size:13px;font-weight:500;color:var(--ink);margin-bottom:4px;">${protocol.name}</div>
            <div style="font-size:12px;color:var(--ink-soft);margin-bottom:10px;">Hafta ${protocol.week} / ${protocol.totalWeeks}</div>
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="flex:1;height:6px;background:var(--cream-dark);border-radius:3px;overflow:hidden;">
                <div style="height:100%;background:var(--teal);border-radius:3px;width:${protocol.progress}%;"></div>
              </div>
              <span style="font-size:12px;font-weight:600;color:var(--teal);">%${protocol.progress}</span>
            </div>
          </div>
        </div>

      </div>
      ${BottomNav('dashboard')}
    </div>
  `;
}
