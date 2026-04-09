export function BottomNav(activeScreen, navigate) {
  const items = [
    { id: 'dashboard', label: 'Ana sayfa', icon: `<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>` },
    { id: 'appointments', label: 'Randevular', icon: `<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>` },
    { id: 'progress', label: 'İlerleme', icon: `<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>` },
    { id: 'profile', label: 'Profil', icon: `<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>` },
  ];

  return `
    <nav class="bottom-nav">
      ${items.map(item => `
        <button class="nav-item ${activeScreen === item.id ? 'active' : ''}" data-screen="${item.id}" onclick="app.navigate('${item.id}')">
          <svg viewBox="0 0 24 24">${item.icon}</svg>
          <span>${item.label}</span>
        </button>
      `).join('')}
    </nav>
  `;
}
