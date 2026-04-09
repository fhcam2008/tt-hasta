import { doctor } from '../data/mockData.js';

export function DoctorProfileScreen(activeTab = 'about', myReview = null, isEditing = false) {
  const months = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  const curYear = 2026, curMonth = 2;
  const availDays = doctor.availableDays;
  const slots = doctor.availableSlots;
  const fullSlots = doctor.fullSlots;

  return `
    <div class="screen active" id="screen-doctor-profile">
      <div class="status-bar">
        <span>09:41</span>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="var(--ink)"><rect x="0" y="10" width="3" height="6" rx="1"/><rect x="4.5" y="7" width="3" height="9" rx="1"/><rect x="9" y="4" width="3" height="12" rx="1"/><rect x="13.5" y="1" width="2.5" height="15" rx="1"/></svg>
      </div>

      <div class="back-header">
        <button class="back-btn" onclick="app.goBack()">
          <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
          Geri dön
        </button>
        <div class="back-header-title">Doktorum</div>
      </div>

      <!-- Hero -->
      <div style="background:#1A1612;padding:20px 20px 0;flex-shrink:0;position:relative;overflow:hidden;">
        <div style="position:absolute;top:-40px;right:-40px;width:160px;height:160px;border-radius:50%;border:1px solid rgba(184,151,90,0.1);"></div>
        <div style="position:relative;z-index:1;padding-bottom:16px;">
          <div style="display:flex;align-items:flex-start;gap:14px;margin-bottom:12px;">
            <div class="avatar" style="width:64px;height:64px;background:${doctor.avatarColor};font-size:22px;border:2px solid rgba(184,151,90,.2);">${doctor.initials}</div>
            <div>
              <div style="font-size:18px;font-weight:600;color:#fff;margin-bottom:2px;">${doctor.name}</div>
              <div style="font-size:12px;color:rgba(255,255,255,.5);margin-bottom:8px;">${doctor.unvan} · ${doctor.primary}</div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;">
                ${doctor.specialties.map(s => `<span style="font-size:10px;padding:2px 8px;border-radius:3px;background:rgba(13,107,94,.25);color:#7FD8C8;">${s}</span>`).join('')}
              </div>
            </div>
          </div>
          <div style="font-size:12px;color:rgba(255,255,255,.4);display:flex;align-items:center;gap:4px;margin-bottom:4px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${doctor.location}
          </div>
          ${doctor.onlineAvailable ? `<div style="display:flex;align-items:center;gap:5px;font-size:11px;color:rgba(255,255,255,.4);">
            <div style="width:6px;height:6px;border-radius:50%;background:#4ADE80;"></div>
            Online randevu müsait
          </div>` : ''}
          <button onclick="app.navigate('doctor-profile', 'appointment')" style="width:100%;margin-top:14px;padding:12px;background:#B8975A;border:none;border-radius:12px;color:#fff;font-size:14px;font-family:var(--font-sans);font-weight:600;cursor:pointer;">Randevu al</button>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${activeTab === 'about' ? 'active' : ''}" onclick="app.navigate('doctor-profile', 'about')">Hakkında</button>
        <button class="tab-btn ${activeTab === 'appointment' ? 'active' : ''}" onclick="app.navigate('doctor-profile', 'appointment')">Randevu</button>
        <button class="tab-btn ${activeTab === 'posts' ? 'active' : ''}" onclick="app.navigate('doctor-profile', 'posts')">Yazıları</button>
        <button class="tab-btn ${activeTab === 'reviews' ? 'active' : ''}" onclick="app.navigate('doctor-profile', 'reviews')">Yorumlar</button>
      </div>

      <div class="scroll-area">

        <!-- HAKKINDA -->
        ${activeTab === 'about' ? `
          <div class="card" style="margin-top:14px;">
            <div class="card-header"><div class="card-title">Hakkında</div></div>
            <div style="padding:12px 16px;font-size:13px;color:var(--ink-soft);line-height:1.7;font-weight:300;">${doctor.bio}</div>
          </div>
          <div class="card">
            <div class="card-header"><div class="card-title">Uzmanlık alanları</div></div>
            ${doctor.expertise.map(e => `
              <div style="display:flex;align-items:flex-start;gap:10px;padding:10px 16px;border-bottom:0.5px solid var(--border);">
                <div style="width:8px;height:8px;border-radius:50%;background:var(--teal);flex-shrink:0;margin-top:4px;"></div>
                <div><div style="font-size:13px;font-weight:500;color:var(--ink);">${e.name}</div><div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">${e.desc}</div></div>
              </div>
            `).join('')}
          </div>
          <div class="card" style="margin-bottom:12px;">
            <div class="card-header"><div class="card-title">Tedavi yöntemleri</div></div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;padding:12px 16px;">
              ${doctor.treatments.map(t => `<span style="font-size:11px;padding:4px 12px;border-radius:20px;border:0.5px solid var(--border);color:var(--ink-soft);">${t}</span>`).join('')}
            </div>
          </div>
        ` : ''}

        <!-- RANDEVU -->
        ${activeTab === 'appointment' ? `
          <div class="card" style="margin-top:14px;">
            <div style="padding:14px 16px;">
              <div style="font-size:13px;font-weight:600;color:var(--ink);margin-bottom:10px;">Seans türü</div>
              <div style="display:flex;gap:8px;margin-bottom:16px;">
                <button id="btn-klinik" style="flex:1;padding:10px;border-radius:12px;border:none;background:var(--teal);color:#fff;font-size:13px;font-family:var(--font-sans);font-weight:500;cursor:pointer;" onclick="app.selectSeansType('klinik')">🏥 Klinik</button>
                <button id="btn-online" style="flex:1;padding:10px;border-radius:12px;border:1px solid var(--border);background:none;color:var(--ink-soft);font-size:13px;font-family:var(--font-sans);cursor:pointer;" onclick="app.selectSeansType('online')">💻 Online</button>
              </div>
              <div style="font-size:12px;color:var(--ink-soft);margin-bottom:10px;">${months[curMonth]} ${curYear}</div>
              <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-bottom:16px;" id="appt-cal">
                ${['Pt','Sa','Ça','Pe','Cu','Ct','Pz'].map(d => `<div style="font-size:9px;color:var(--ink-ghost);text-align:center;padding-bottom:3px;">${d}</div>`).join('')}
                ${Array(3).fill('<div></div>').join('')}
                ${Array.from({length:31},(_,i)=>i+1).map(d => {
                  const av = availDays.includes(d);
                  const past = d < 27;
                  const bg = av && !past ? 'var(--cream-dark)' : 'transparent';
                  const col = av && !past ? 'var(--ink)' : 'var(--ink-ghost)';
                  return `<div onclick="app.selectApptDay(${d}, ${av}, ${past})" data-day="${d}"
                    style="text-align:center;padding:6px 2px;border-radius:6px;font-size:11px;
                    background:${bg};color:${col};cursor:${av&&!past?'pointer':'default'};">${d}</div>`;
                }).join('')}
              </div>
              <div id="slot-section" style="display:none;">
                <div style="font-size:12px;font-weight:500;color:var(--ink-soft);margin-bottom:8px;" id="slot-label"></div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:14px;" id="slot-grid"></div>
                <div style="border-top:0.5px solid var(--border);padding-top:12px;">
                  <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;"><span style="color:var(--ink-soft);">Seçilen tarih</span><span style="font-weight:500;color:var(--ink);" id="sel-date-txt">—</span></div>
                  <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;"><span style="color:var(--ink-soft);">Seçilen saat</span><span style="font-weight:500;color:var(--ink);" id="sel-time-txt">—</span></div>
                  <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:14px;"><span style="color:var(--ink-soft);">Süre</span><span style="font-weight:500;color:var(--ink);">45 dk</span></div>
                  <button id="confirm-btn" disabled onclick="app.confirmAppt()"
                    style="width:100%;padding:13px;border-radius:12px;border:none;background:var(--teal);color:#fff;font-size:14px;font-family:var(--font-sans);font-weight:600;cursor:pointer;opacity:.5;">
                    Randevuyu onayla
                  </button>
                  <div style="text-align:center;margin-top:8px;font-size:11px;color:var(--ink-ghost);">Ücretsiz iptal · 24 saat öncesine kadar</div>
                </div>
              </div>
            </div>
          </div>
        ` : ''}

        <!-- YAZILARI -->
        ${activeTab === 'posts' ? `
          ${doctor.posts.map(p => `
            <div style="background:var(--white);border:0.5px solid var(--border);border-radius:16px;margin:12px 16px 0;display:flex;gap:12px;padding:12px;cursor:pointer;">
              <div style="width:56px;height:56px;border-radius:10px;background:${p.imgGradient};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <span style="font-family:'Cormorant Garamond',serif;font-size:20px;color:rgba(255,255,255,.2);">✦</span>
              </div>
              <div>
                <div style="font-size:10px;color:var(--teal);font-weight:500;margin-bottom:3px;letter-spacing:.5px;">${p.cat}</div>
                <div style="font-size:13px;color:var(--ink);line-height:1.35;margin-bottom:4px;">${p.title}</div>
                <div style="font-size:11px;color:var(--ink-ghost);">${p.readTime} okuma</div>
              </div>
            </div>
          `).join('')}
          <div style="height:12px;"></div>
        ` : ''}

        <!-- YORUMLAR -->
        ${activeTab === 'reviews' ? `
          <!-- Puan özeti -->
          <div class="card" style="margin-top:14px;">
            <div style="display:flex;align-items:center;gap:16px;padding:16px;">
              <div style="text-align:center;">
                <div style="font-size:40px;font-weight:600;color:var(--ink);line-height:1;">${doctor.rating}</div>
                <div style="color:#B8975A;font-size:16px;letter-spacing:2px;">★★★★★</div>
                <div style="font-size:11px;color:var(--ink-ghost);margin-top:3px;">${doctor.reviewCount} yorum</div>
              </div>
              <div style="flex:1;display:flex;flex-direction:column;gap:5px;">
                ${[{n:5,w:'88%',cnt:74},{n:4,w:'10%',cnt:8},{n:3,w:'2%',cnt:2}].map(r => `
                  <div style="display:flex;align-items:center;gap:6px;font-size:11px;">
                    <span style="color:var(--ink-soft);width:10px;">${r.n}</span>
                    <div style="flex:1;height:4px;background:var(--cream-dark);border-radius:2px;overflow:hidden;">
                      <div style="width:${r.w};height:100%;background:#B8975A;border-radius:2px;"></div>
                    </div>
                    <span style="color:var(--ink-ghost);width:16px;text-align:right;">${r.cnt}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Yorum yap / mevcut yorum -->
          ${!myReview ? `
            <div style="margin:10px 16px 0;display:flex;align-items:center;gap:10px;padding:14px;background:var(--white);border-radius:16px;border:1.5px dashed var(--teal);cursor:pointer;" onclick="app.showReviewForm()">
              <div style="width:38px;height:38px;border-radius:50%;background:var(--teal-light);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="12" y1="8" x2="12" y2="14"/><line x1="9" y1="11" x2="15" y2="11"/></svg>
              </div>
              <div>
                <div style="font-size:13px;font-weight:500;color:var(--teal);">Yorum yap</div>
                <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">Dr. Aydın'la deneyiminizi paylaşın</div>
              </div>
            </div>
          ` : `
            <div style="margin:10px 16px 0;background:var(--white);border:1.5px solid var(--teal);border-radius:16px;overflow:hidden;">
              <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:var(--teal-light);border-bottom:0.5px solid #9FD8C8;">
                <div style="font-size:12px;font-weight:500;color:#0D6B5E;display:flex;align-items:center;gap:5px;">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0D6B5E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  Yorumunuz
                </div>
                <div style="font-size:12px;color:var(--teal);cursor:pointer;font-weight:500;" onclick="app.editReview()">✏️ Düzenle</div>
              </div>
              <div style="padding:12px 14px;">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                  <div class="avatar" style="width:28px;height:28px;background:var(--teal);font-size:10px;">AY</div>
                  <span style="font-size:12px;font-weight:500;color:var(--ink);">Ayşe Yılmaz</span>
                  <span style="font-size:11px;color:var(--ink-ghost);margin-left:auto;">Bugün</span>
                </div>
                <div style="color:#B8975A;font-size:13px;margin-bottom:6px;">${'★'.repeat(myReview.stars)}${'☆'.repeat(5-myReview.stars)}</div>
                <div style="font-size:12px;color:var(--ink-soft);line-height:1.6;">${myReview.text}</div>
              </div>
            </div>
          `}

          <!-- Diğer yorumlar -->
          ${doctor.reviews.map(r => `
            <div class="card" style="margin-top:10px;">
              <div style="padding:12px 16px;">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                  <div class="avatar" style="width:30px;height:30px;background:var(--cream-dark);font-size:11px;color:var(--ink-soft);">${r.initials}</div>
                  <div style="font-size:13px;font-weight:500;color:var(--ink);">${r.name}</div>
                  <div style="font-size:11px;color:var(--ink-ghost);margin-left:auto;">${r.date}</div>
                </div>
                <div style="color:#B8975A;font-size:12px;margin-bottom:6px;">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
                <div style="font-size:12px;color:var(--ink-soft);line-height:1.6;">${r.text}</div>
              </div>
            </div>
          `).join('')}
          <div style="height:12px;"></div>
        ` : ''}

      </div>
    </div>
  `;
}
