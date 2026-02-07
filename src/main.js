import { createHeader } from './components/Header.js';
import { createSidebar, toggleSidebar, updateSidebarActive } from './components/Sidebar.js';
import { createHomePage, loadSearchResults } from './pages/HomePage.js';
import { createVideoPage } from './pages/VideoPage.js';
import router from './utils/router.js';

// Initialize the application
function initApp() {
    const app = document.getElementById('app');

    // Create header
    const header = createHeader(
        () => toggleSidebar(),
        (query) => {
            window.location.hash = `/search/${encodeURIComponent(query)}`;
        }
    );
    app.appendChild(header);

    // Create main layout
    const mainLayout = document.createElement('div');
    mainLayout.className = 'main-layout';

    // Create sidebar
    mainLayout.appendChild(createSidebar());

    // Create main content area
    const mainContent = document.createElement('main');
    mainContent.className = 'main-content';
    mainContent.id = 'main-content';
    mainLayout.appendChild(mainContent);

    app.appendChild(mainLayout);

    // Setup routes
    setupRoutes();
}

function setupRoutes() {
    router.addRoute('/', () => {
        renderPage(createHomePage());
        updateSidebarActive('/');
        document.title = 'YouTube';
    });

    router.addRoute('/video', (params) => {
        if (params.id) {
            renderVideoPage(params.id);
            document.title = 'YouTube';
        } else {
            router.navigate('/');
        }
    });

    router.addRoute('/search', (params) => {
        if (params.query) {
            const page = createHomePage();
            renderPage(page);
            // Update search input
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.value = params.query;
            }
            // Load search results after page is rendered
            setTimeout(() => loadSearchResults(params.query), 100);
            document.title = `${params.query} - YouTube`;
        } else {
            router.navigate('/');
        }
    });

    // Handle initial route
    router.handleRoute();
}

function renderPage(pageElement) {
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
        mainContent.innerHTML = '';
        mainContent.appendChild(pageElement);
        window.scrollTo(0, 0);
    }

    // Show sidebar for non-video pages
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.style.display = '';
    }

    const mainContentEl = document.querySelector('.main-content');
    if (mainContentEl) {
        mainContentEl.style.marginLeft = '';
    }
}

function renderVideoPage(videoId) {
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
        mainContent.innerHTML = '';
        mainContent.appendChild(createVideoPage(videoId));
        mainContent.style.marginLeft = '0';
        mainContent.style.padding = '0';
        window.scrollTo(0, 0);
    }

    // Hide sidebar on video page
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.style.display = 'none';
    }

    updateSidebarActive('');
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initApp);
