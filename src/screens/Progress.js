import { currentUser, weeklyData, activityData, badges, pointHistory } from '../data/mockData.js';
import { BottomNav } from '../components/BottomNav.js';

export function ProgressScreen() {
  const pct = Math.round((currentUser.points / currentUser.nextLevelPoints) * 100);
  const circumference = 2 * Math.PI * 44;
  const offset = circumference - (pct / 100) * circumference;

  const heatmapDays = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'];
  const offset2 = 3;

  function badgeIcon(type) {
    const icons = {
      star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
      zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
      calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><polyline points="16 2 16 8 12 6 8 8 8 2"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
      award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>',
    };
    return icons[type] || icons.star;
  }

  const badgeColors = {
    teal: { bg: '#E1F5EE', stroke: '#0F6E56' },
    amber: { bg: '#FAEEDA', stroke: '#854F0B' },
    purple: { bg: '#EEEDFE', stroke: '#534AB7' },
    green: { bg: '#EAF3DE', stroke: '#3B6D11' },
    coral: { bg: '#FAECE7', stroke: '#993C1D' },
  };

  const ptColors = { bonus: '#B8975A', task: '#0D9488', appointment: '#534AB7', streak: '#EF4444' };

  return `
    <div class="screen active" id="screen-progress">
      <div class="status-bar">
        <span>09:41</span>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="var(--ink)"><rect x="0" y="10" width="3" height="6" rx="1"/><rect x="4.5" y="7" width="3" height="9" rx="1"/><rect x="9" y="4" width="3" height="12" rx="1"/><rect x="13.5" y="1" width="2.5" height="15" rx="1"/></svg>
      </div>
      <div class="screen-header">
        <div class="header-title">İlerleme</div>
      </div>

      <div class="scroll-area">

        <!-- Puan halkası + seviye -->
        <div class="card" style="margin-top:16px;">
          <div class="card-body" style="display:flex;align-items:center;gap:16px;">
            <div style="position:relative;width:100px;height:100px;flex-shrink:0;">
              <svg viewBox="0 0 100 100" width="100" height="100">
                <circle cx="50" cy="50" r="44" fill="none" stroke="var(--cream-dark)" stroke-width="8"/>
                <circle cx="50" cy="50" r="44" fill="none" stroke="var(--teal)" stroke-width="8"
                  stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"
                  stroke-linecap="round" transform="rotate(-90 50 50)"/>
              </svg>
              <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
                <div style="font-size:20px;font-weight:600;color:var(--ink);line-height:1;">${currentUser.points}</div>
                <div style="font-size:10px;color:var(--ink-soft);">puan</div>
              </div>
            </div>
            <div style="flex:1;">
              <div style="font-size:15px;font-weight:600;color:var(--ink);margin-bottom:4px;">${currentUser.name}</div>
              <div style="font-size:12px;color:var(--ink-soft);margin-bottom:8px;">Seviye ${currentUser.level} — ${currentUser.levelName}</div>
              <div style="height:5px;background:var(--cream-dark);border-radius:3px;overflow:hidden;margin-bottom:4px;">
                <div style="height:100%;background:var(--teal);border-radius:3px;width:${pct}%;"></div>
              </div>
              <div style="font-size:10px;color:var(--ink-ghost);">Seviye ${currentUser.level + 1} için ${currentUser.nextLevelPoints - currentUser.points} puan daha</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;padding:0 16px 14px;">
            <div style="background:var(--cream-dark);border-radius:12px;padding:10px 8px;text-align:center;">
              <div style="font-size:18px;font-weight:600;color:var(--ink);line-height:1;">${currentUser.points}</div>
              <div style="font-size:10px;color:var(--ink-soft);margin-top:3px;">Toplam puan</div>
              <div style="font-size:9px;color:var(--teal);margin-top:2px;">+30 bugün</div>
            </div>
            <div style="background:var(--cream-dark);border-radius:12px;padding:10px 8px;text-align:center;">
              <div style="font-size:18px;font-weight:600;color:var(--ink);line-height:1;">${currentUser.streak}</div>
              <div style="font-size:10px;color:var(--ink-soft);margin-top:3px;">Gün serisi</div>
              <div style="font-size:9px;color:var(--teal);margin-top:2px;">Kişisel rekor</div>
            </div>
            <div style="background:var(--cream-dark);border-radius:12px;padding:10px 8px;text-align:center;">
              <div style="font-size:18px;font-weight:600;color:var(--ink);line-height:1;">${currentUser.totalTasks}</div>
              <div style="font-size:10px;color:var(--ink-soft);margin-top:3px;">Görev bitti</div>
              <div style="font-size:9px;color:var(--teal);margin-top:2px;">%${currentUser.successRate} başarı</div>
            </div>
          </div>
        </div>

        <!-- Haftalık seri -->
        <div class="card" style="margin-top:12px;">
          <div class="card-header">
            <div class="card-title">Bu haftaki seri</div>
            <span style="font-size:13px;">🔥 ${currentUser.streak} gün</span>
          </div>
          <div class="card-body">
            <div style="display:flex;gap:6px;justify-content:space-between;">
              ${weeklyData.map(d => `
                <div style="display:flex;flex-direction:column;align-items:center;gap:5px;">
                  <div style="width:36px;height:36px;border-radius:50%;${
                    d.done ? 'background:var(--teal);' :
                    d.isToday ? 'background:var(--teal-light);border:2px solid var(--teal);' :
                    'background:var(--cream-dark);'
                  }display:flex;align-items:center;justify-content:center;">
                    ${d.done ? '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="2 7 5.5 10.5 12 3"/></svg>' :
                      d.isToday ? '<div style="width:6px;height:6px;border-radius:50%;background:var(--teal);"></div>' :
                      '<svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="var(--ink-ghost)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="3" x2="11" y2="11"/><line x1="11" y1="3" x2="3" y2="11"/></svg>'
                    }
                  </div>
                  <div style="font-size:9px;color:${d.isToday ? 'var(--teal)' : 'var(--ink-ghost)'};font-weight:${d.isToday ? '600' : '400'};">${d.day}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Aktivite heatmap -->
        <div class="card" style="margin-top:12px;">
          <div class="card-header">
            <div class="card-title">Görev tamamlama</div>
            <div style="font-size:11px;color:var(--ink-soft);">Ocak 2026</div>
          </div>
          <div class="card-body">
            <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px;">
              ${heatmapDays.map(d => `<div style="font-size:9px;color:var(--ink-ghost);text-align:center;padding-bottom:3px;">${d}</div>`).join('')}
              ${Array(offset2).fill('<div></div>').join('')}
              ${activityData.map(l => {
                const colors = ['var(--cream-dark)', '#9FE1CB', '#5DCAA5', '#1D9E75', '#0F6E56'];
                return `<div style="aspect-ratio:1;border-radius:3px;background:${colors[l]};"></div>`;
              }).join('')}
            </div>
            <div style="display:flex;align-items:center;gap:4px;margin-top:8px;justify-content:flex-end;">
              <span style="font-size:9px;color:var(--ink-ghost);">Az</span>
              ${['var(--cream-dark)', '#9FE1CB', '#5DCAA5', '#1D9E75', '#0F6E56'].map(c =>
                `<div style="width:12px;height:12px;border-radius:3px;background:${c};"></div>`
              ).join('')}
              <span style="font-size:9px;color:var(--ink-ghost);">Çok</span>
            </div>
          </div>
        </div>

        <!-- Rozetler -->
        <div class="sec-label" style="margin-top:4px;">ROZETLER</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:0 16px;">
          ${badges.map(b => {
            const c = badgeColors[b.color] || badgeColors.teal;
            return `
              <div style="background:var(--white);border:0.5px solid var(--border);border-radius:14px;padding:12px 8px;text-align:center;${b.unlocked ? '' : 'opacity:.4;'}">
                <div style="width:44px;height:44px;border-radius:50%;background:${c.bg};display:flex;align-items:center;justify-content:center;margin:0 auto 8px;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c.stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    ${badgeIcon(b.icon)}
                  </svg>
                </div>
                <div style="font-size:10px;font-weight:500;color:var(--ink);margin-bottom:2px;">${b.name}</div>
                <div style="font-size:9px;color:var(--ink-soft);">${b.desc}</div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Puan geçmişi -->
        <div class="sec-label" style="margin-top:8px;">PUAN GEÇMİŞİ</div>
        <div class="card" style="margin-bottom:12px;">
          ${pointHistory.map(p => `
            <div class="info-row">
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="width:8px;height:8px;border-radius:50%;background:${ptColors[p.type]};flex-shrink:0;"></div>
                <div>
                  <div style="font-size:12px;color:var(--ink);">${p.label}</div>
                  <div style="font-size:10px;color:var(--ink-ghost);margin-top:1px;">${p.date}</div>
                </div>
              </div>
              <div style="font-size:13px;font-weight:600;color:var(--teal);">+${p.points}</div>
            </div>
          `).join('')}
        </div>

      </div>
      ${BottomNav('progress')}
    </div>
  `;
}
