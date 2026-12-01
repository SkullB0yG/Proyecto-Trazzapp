import { renderLoginView } from '../views/LoginView.js';
import {
  ensureDashboardLayout,
  renderDashboardHome,
  renderModuleInDevelopment,
} from '../views/DashboardLayout.js';
import { renderUsuariosView } from '../views/UsuariosView.js';

const DEFAULT_ROUTE = '/login';

const ROUTES = {
  '/login': {
    type: 'public',
    render: (container) => renderLoginView(container, { navigate }),
  },
  '/dashboard': {
    type: 'dashboard',
    title: 'Dashboard',
    render: (contentContainer) => renderDashboardHome(contentContainer),
  },
  '/dashboard/usuarios': {
    type: 'dashboard',
    title: 'Usuarios',
    render: (contentContainer) => renderUsuariosView(contentContainer),
  },
  '/dashboard/solicitudes': {
    type: 'dashboard',
    title: 'Solicitudes',
    render: (contentContainer) => renderModuleInDevelopment(contentContainer, 'Solicitudes'),
  },
  '/dashboard/ordenes': {
    type: 'dashboard',
    title: 'Órdenes',
    render: (contentContainer) => renderModuleInDevelopment(contentContainer, 'Órdenes'),
  },
  '/dashboard/procesos': {
    type: 'dashboard',
    title: 'Procesos',
    render: (contentContainer) => renderModuleInDevelopment(contentContainer, 'Procesos'),
  },
  '/dashboard/productos': {
    type: 'dashboard',
    title: 'Productos / Plantillas',
    render: (contentContainer) =>
      renderModuleInDevelopment(contentContainer, 'Productos / Plantillas'),
  },
  '/dashboard/configuracion': {
    type: 'dashboard',
    title: 'Configuración',
    render: (contentContainer) => renderModuleInDevelopment(contentContainer, 'Configuración'),
  },
};

let appContainer = null;

/**
 * Normaliza la ruta removiendo barras finales redundantes (excepto "/").
 *
 * @param {string} pathname
 * @returns {string}
 */
function normalizePath(pathname) {
  if (!pathname || pathname === '/') {
    return '/';
  }
  return pathname.length > 1 && pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname;
}

/**
 * Resuelve la ruta válida o aplica redirección por defecto hacia "/login".
 *
 * @param {string} pathname
 * @returns {{ path: string, redirected: boolean }}
 */
function resolveRoute(pathname) {
  const normalized = normalizePath(pathname);
  if (normalized === '/' || !Object.prototype.hasOwnProperty.call(ROUTES, normalized)) {
    return { path: DEFAULT_ROUTE, redirected: normalized !== DEFAULT_ROUTE || normalized === '/' };
  }
  return { path: normalized, redirected: false };
}

/**
 * Renderiza la vista correspondiente a la ruta activa dentro de #app
 * (o dentro de #dashboard-content para rutas hijas sin recargar el layout).
 *
 * @param {string} pathname
 */
function renderRoute(pathname) {
  if (!appContainer) return;

  const { path, redirected } = resolveRoute(pathname);
  if (redirected) {
    window.history.replaceState(null, '', path);
  }

  const route = ROUTES[path];

  if (route.type === 'dashboard') {
    const dashboardContent = ensureDashboardLayout(appContainer, {
      navigate,
      activePath: path,
      sectionTitle: route.title,
    });
    if (dashboardContent) {
      route.render(dashboardContent);
    }
    return;
  }

  route.render(appContainer);
}

/**
 * Navega sin recargar la página usando History API.
 *
 * @param {string} to
 * @param {{ replace?: boolean }} [options]
 */
export function navigate(to, { replace = false } = {}) {
  const { path } = resolveRoute(to);
  const current = normalizePath(window.location.pathname);

  if (current !== path) {
    if (replace) {
      window.history.replaceState(null, '', path);
    } else {
      window.history.pushState(null, '', path);
    }
  }

  renderRoute(path);
}

/**
 * Retorna la ruta actual normalizada.
 *
 * @returns {string}
 */
export function getCurrentPath() {
  return normalizePath(window.location.pathname);
}

/**
 * Inicializa el router SPA sobre el elemento contenedor (#app).
 *
 * @param {HTMLElement} rootElement
 */
export function initRouter(rootElement) {
  appContainer = rootElement;

  window.addEventListener('popstate', () => {
    renderRoute(window.location.pathname);
  });

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-link]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || !href.startsWith('/')) return;

    event.preventDefault();
    navigate(href);
  });

  renderRoute(window.location.pathname);
}
