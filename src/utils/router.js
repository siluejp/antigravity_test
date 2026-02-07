// Simple hash-based router
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;

        window.addEventListener('hashchange', () => this.handleRoute());
        window.addEventListener('load', () => this.handleRoute());
    }

    addRoute(path, handler) {
        this.routes[path] = handler;
    }

    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const [path, params] = this.parseHash(hash);

        const handler = this.routes[path];
        if (handler) {
            this.currentRoute = path;
            handler(params);
        } else {
            // Default to home
            this.navigate('/');
        }
    }

    parseHash(hash) {
        const parts = hash.split('/').filter(Boolean);

        if (parts.length === 0) {
            return ['/', {}];
        }

        if (parts[0] === 'video' && parts[1]) {
            return ['/video', { id: parts[1] }];
        }

        if (parts[0] === 'search' && parts[1]) {
            return ['/search', { query: decodeURIComponent(parts[1]) }];
        }

        return ['/' + parts[0], {}];
    }

    navigate(path) {
        window.location.hash = path;
    }

    getCurrentRoute() {
        return this.currentRoute;
    }
}

export const router = new Router();
export default router;
