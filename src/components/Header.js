// Header Component
export function createHeader(onMenuClick, onSearch) {
    const header = document.createElement('header');
    header.className = 'header';
    header.innerHTML = `
    <div class="header-left">
      <button class="menu-btn" id="menu-toggle" aria-label="メニュー">
        <svg viewBox="0 0 24 24" width="24" height="24">
          <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
        </svg>
      </button>
      <div class="logo" id="logo-home">
        <svg viewBox="0 0 90 20" height="20">
          <g fill="none">
            <path fill="#FF0000" d="M27.9 3.8c-.8-.8-1.8-1.2-3-1.2H5.1C4 2.6 3 3 2.1 3.8 1.4 4.7 1 5.7 1 6.9v6.2c0 1.2.4 2.2 1.1 3 .8.9 1.8 1.3 3 1.3h19.8c1.2 0 2.2-.4 3-1.3.7-.8 1.1-1.8 1.1-3V6.9c0-1.2-.4-2.2-1.1-3.1zm-7.6 6.7-7.5 3.8V6.6l7.5 4z"/>
            <g fill="#fff">
              <path d="M27.9 3.8c-.8-.8-1.8-1.2-3-1.2H5.1C4 2.6 3 3 2.1 3.8 1.4 4.7 1 5.7 1 6.9v6.2c0 1.2.4 2.2 1.1 3 .8.9 1.8 1.3 3 1.3h19.8c1.2 0 2.2-.4 3-1.3.7-.8 1.1-1.8 1.1-3V6.9c0-1.2-.4-2.2-1.1-3.1zm-7.6 6.7-7.5 3.8V6.6l7.5 4z"/>
            </g>
          </g>
        </svg>
        <span class="logo-text">YouTube</span>
        <span class="country-code">JP</span>
      </div>
    </div>
    
    <div class="header-center">
      <div class="search-container">
        <form class="search-form" id="search-form">
          <input type="text" class="search-input" id="search-input" placeholder="検索">
          <button type="submit" class="search-btn" aria-label="検索">
            <svg viewBox="0 0 24 24">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
          </button>
        </form>
        <button class="voice-btn" aria-label="音声で検索">
          <svg viewBox="0 0 24 24">
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 14.2 14.47 16 12 16s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V20c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/>
          </svg>
        </button>
      </div>
    </div>
    
    <div class="header-right">
      <button class="icon-btn" aria-label="作成">
        <svg viewBox="0 0 24 24">
          <path d="M14 13h-3v3H9v-3H6v-2h3V8h2v3h3v2zm3-7H3v12h14v-6.39l4 1.83V8.56l-4 1.83V6zm-1 9H4V7h12v6z"/>
        </svg>
      </button>
      <button class="icon-btn" aria-label="通知">
        <svg viewBox="0 0 24 24">
          <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/>
        </svg>
      </button>
      <div class="avatar">U</div>
    </div>
  `;

    // Event listeners
    header.querySelector('#menu-toggle').addEventListener('click', onMenuClick);

    header.querySelector('#logo-home').addEventListener('click', () => {
        window.location.hash = '/';
    });

    header.querySelector('#search-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const query = header.querySelector('#search-input').value.trim();
        if (query && onSearch) {
            onSearch(query);
        }
    });

    return header;
}
