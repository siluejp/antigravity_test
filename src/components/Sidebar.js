// Sidebar Component
const sidebarItems = {
    main: [
        { icon: 'home', label: 'ホーム', path: '/', active: true },
        { icon: 'shorts', label: 'ショート', path: '/shorts' },
        { icon: 'subscriptions', label: '登録チャンネル', path: '/subscriptions' },
    ],
    you: [
        { icon: 'library', label: '自分の動画', path: '/library' },
        { icon: 'history', label: '履歴', path: '/history' },
        { icon: 'playlist', label: '再生リスト', path: '/playlists' },
        { icon: 'watch-later', label: '後で見る', path: '/watch-later' },
        { icon: 'liked', label: '高く評価した動画', path: '/liked' },
    ],
    explore: [
        { icon: 'trending', label: '急上昇', path: '/trending' },
        { icon: 'music', label: '音楽', path: '/music' },
        { icon: 'gaming', label: 'ゲーム', path: '/gaming' },
        { icon: 'news', label: 'ニュース', path: '/news' },
        { icon: 'sports', label: 'スポーツ', path: '/sports' },
    ]
};

const icons = {
    home: '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>',
    shorts: '<path d="M10 14.65v-5.3L15 12l-5 2.65zm7.77-4.33c-.77-.32-1.2-.5-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.24-2.53-5.07-1.56L6 6.94c-1.84.96-2.53 3.23-1.56 5.06.97 1.84 3.24 2.53 5.07 1.56l.5-.26-.5.26c.77.32 1.2.5 1.2.5l-1.43-.75c-1.84.96-4.11.27-5.07-1.56-.96-1.84-.27-4.1 1.56-5.06l8.5-4.5c1.84-.96 4.11-.27 5.07 1.56.96 1.84.27 4.1-1.56 5.06l-.34.18.34-.18c-.77-.32-1.2-.5-1.2-.5l1.43.75c1.84-.96 4.11-.27 5.07 1.56.96 1.84.27 4.1-1.56 5.06l-8.5 4.5c-1.84.96-4.11.27-5.07-1.56-.26-.49-.4-1.01-.45-1.53 0-.07-.01-.15-.01-.22V17c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2v-6.68z"/>',
    subscriptions: '<path d="M18.5 6.5v11H6.5v-11h12zM5 5v14h15V5H5zm7 10l4-3-4-3v6z"/>',
    library: '<path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z"/>',
    history: '<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>',
    playlist: '<path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/>',
    'watch-later': '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>',
    liked: '<path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>',
    trending: '<path d="M17.53 11.2c-.23-.3-.5-.56-.77-.82-.27-.26-.55-.48-.85-.68-.31-.21-.63-.4-.95-.52-.32-.12-.65-.17-.95-.17-.4 0-.73.09-.99.24-.26.14-.46.41-.57.82-.12.43-.1.87.04 1.33.15.45.4.87.74 1.26.34.38.76.71 1.24.95.48.24 1.01.35 1.57.32.55-.02 1.03-.22 1.4-.58.38-.37.62-.79.73-1.27.11-.48.1-.98-.03-1.48-.13-.51-.37-1-.7-1.4zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.35 12.75c-.32.33-.71.59-1.14.77-.43.18-.9.27-1.39.27-.49 0-.96-.09-1.39-.27-.43-.18-.82-.44-1.14-.77-.32-.33-.58-.72-.77-1.17-.19-.45-.29-.95-.29-1.48v-.78c0-.53.1-1.03.29-1.48.19-.45.45-.84.77-1.17.32-.33.71-.59 1.14-.77.43-.18.9-.27 1.39-.27.49 0 .96.09 1.39.27.43.18.82.44 1.14.77.32.33.58.72.77 1.17.19.45.29.95.29 1.48v.78c0 .53-.1 1.03-.29 1.48-.19.45-.45.84-.77 1.17z"/>',
    music: '<path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>',
    gaming: '<path d="M21.58 16.09l-1.09-7.66C20.21 6.46 18.52 5 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19h0c.68 0 1.32-.27 1.8-.75L9 16h6l2.25 2.25c.48.48 1.13.75 1.8.75h0C20.61 19 21.8 17.63 21.58 16.09zM11 11H9v2H8v-2H6v-1h2V8h1v2h2v1zm4-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>',
    news: '<path d="M22 3H2v18h20V3zm-2 16H4V5h16v14zm-8-4h6v2h-6v-2zm0-4h6v2h-6v-2zM4 9h6v6H4V9z"/>',
    sports: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L10 14v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>'
};

export function createSidebar(collapsed = false) {
    const sidebar = document.createElement('aside');
    sidebar.className = `sidebar${collapsed ? ' collapsed' : ''}`;
    sidebar.id = 'sidebar';

    const getIcon = (name) => `<svg viewBox="0 0 24 24">${icons[name] || icons.home}</svg>`;

    sidebar.innerHTML = `
    <div class="sidebar-section">
      ${sidebarItems.main.map(item => `
        <a href="#${item.path}" class="sidebar-item${item.active ? ' active' : ''}" data-path="${item.path}">
          ${getIcon(item.icon)}
          <span>${item.label}</span>
        </a>
      `).join('')}
    </div>
    
    <div class="sidebar-section">
      <div class="sidebar-title">あなた</div>
      ${sidebarItems.you.map(item => `
        <a href="#${item.path}" class="sidebar-item" data-path="${item.path}">
          ${getIcon(item.icon)}
          <span>${item.label}</span>
        </a>
      `).join('')}
    </div>
    
    <div class="sidebar-section">
      <div class="sidebar-title">探索</div>
      ${sidebarItems.explore.map(item => `
        <a href="#${item.path}" class="sidebar-item" data-path="${item.path}">
          ${getIcon(item.icon)}
          <span>${item.label}</span>
        </a>
      `).join('')}
    </div>
  `;

    return sidebar;
}

export function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');

    if (sidebar) {
        sidebar.classList.toggle('collapsed');
    }
    if (mainContent) {
        mainContent.classList.toggle('sidebar-collapsed');
    }
}

export function updateSidebarActive(path) {
    const items = document.querySelectorAll('.sidebar-item');
    items.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.path === path) {
            item.classList.add('active');
        }
    });
}
