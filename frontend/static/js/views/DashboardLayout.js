import { createLogo } from '../components/Logo.js';
import { createApiHealthIndicator } from '../components/ApiHealthIndicator.js';
import { createThemeToggle } from '../components/ThemeToggle.js';
import { sessionStore } from '../store/sessionStore.js';

export const DASHBOARD_NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', section: 'principal' },
  { path: '/dashboard/usuarios', label: 'Usuarios', section: 'principal' },
  {
    path: '/dashboard/solicitudes',
    label: 'Solicitudes',
    section: 'modulos',
    inDevelopment: true,
  },
  {
    path: '/dashboard/ordenes',
    label: 'Órdenes',
    section: 'modulos',
    inDevelopment: true,
  },
  {
    path: '/dashboard/procesos',
    label: 'Procesos',
    section: 'modulos',
    inDevelopment: true,
  },
  {
    path: '/dashboard/productos',
    label: 'Productos / Plantillas',
    section: 'modulos',
    inDevelopment: true,
  },
  {
    path: '/dashboard/configuracion',
    label: 'Configuración',
    section: 'modulos',
    inDevelopment: true,
  },
];

const RECENT_ACTIVITY = [
  { code: 'OP-1042', process: 'Recepción de inventario central', area: 'Logística Norte', active: true },
  { code: 'OP-1043', process: 'Verificación de lote #B-209', area: 'Control Interno', active: false },
  { code: 'OP-1044', process: 'Despacho programado Turno B', area: 'Operaciones', active: true },
];

/**
 * Cierra el menú lateral en móvil.
 *
 * @param {HTMLElement} root
 */
function closeMobileSidebar(root) {
  const sidebar = root.querySelector('#dashboard-sidebar');
  const backdrop = root.querySelector('#sidebar-backdrop');
  const toggleBtn = root.querySelector('#sidebar-toggle');

  if (sidebar) sidebar.classList.remove('sidebar--open');
  if (backdrop) backdrop.classList.remove('sidebar-backdrop--visible');
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
}

/**
 * Monta el layout persistente del Dashboard dentro de #app si aún no existe,
 * o actualiza el estado activo cuando ya está montado.
 *
 * @param {HTMLElement} container
 * @param {{ navigate: (path: string) => void, activePath: string, sectionTitle: string }} context
 * @returns {HTMLElement | null} Contenedor #dashboard-content para vistas hijas
 */
export function ensureDashboardLayout(container, { navigate, activePath, sectionTitle }) {
  const existingShell = container.querySelector('[data-layout="dashboard"]');

  if (!existingShell) {
    const primaryLinks = DASHBOARD_NAV_ITEMS.filter((item) => item.section === 'principal');
    const moduleLinks = DASHBOARD_NAV_ITEMS.filter((item) => item.section === 'modulos');

    const renderLink = (item) => `
      <a
        href="${item.path}"
        data-link
        data-nav-path="${item.path}"
        class="nav-item ${item.path === activePath ? 'nav-item--active' : ''}"
      >
        <span>${item.label}</span>
        ${item.inDevelopment ? '<span class="nav-item__tag">Pronto</span>' : ''}
      </a>
    `;

    container.innerHTML = `
      <div class="app-shell" data-layout="dashboard">
        <div class="sidebar-backdrop" id="sidebar-backdrop"></div>

        <aside class="sidebar" id="dashboard-sidebar" aria-label="Menú lateral">
          <div class="sidebar__header">
            <div id="sidebar-brand"></div>
            <button
              type="button"
              class="sidebar__close"
              id="sidebar-close"
              aria-label="Cerrar menú"
            >
              ✕
            </button>
          </div>

          <nav class="sidebar__nav" aria-label="Navegación principal">
            <span class="sidebar__section-label">Principal</span>
            ${primaryLinks.map(renderLink).join('')}

            <span class="sidebar__section-label">Módulos operativos</span>
            ${moduleLinks.map(renderLink).join('')}
          </nav>

          <div class="sidebar__footer">
            <button type="button" class="nav-item nav-item--logout" id="logout-btn">
              <span>Cerrar sesión</span>
            </button>
          </div>
        </aside>

        <div class="main-area">
          <header class="topbar">
            <div class="topbar__left">
              <button
                type="button"
                class="sidebar__toggle"
                id="sidebar-toggle"
                aria-label="Abrir menú"
                aria-controls="dashboard-sidebar"
                aria-expanded="false"
              >
                ☰
              </button>
              <div>
                <h1 class="topbar__title" id="dashboard-section-title">${sectionTitle}</h1>
              </div>
            </div>

            <div class="topbar__right">
              <div id="topbar-health"></div>
              <span class="user-role-pill" title="Rol de usuario actual">
                <span class="user-role-pill__dot" aria-hidden="true"></span>
                <span>${sessionStore.role}</span>
              </span>
              <div id="topbar-theme-toggle"></div>
            </div>
          </header>

          <main id="dashboard-content" class="dashboard-content"></main>
        </div>
      </div>
    `;

    const sidebarBrand = container.querySelector('#sidebar-brand');
    if (sidebarBrand) {
      sidebarBrand.appendChild(createLogo({ variant: 'dark', size: 'sm' }));
    }

    const topbarTheme = container.querySelector('#topbar-theme-toggle');
    if (topbarTheme) {
      topbarTheme.appendChild(createThemeToggle());
    }

    const topbarHealth = container.querySelector('#topbar-health');
    if (topbarHealth) {
      topbarHealth.appendChild(createApiHealthIndicator({ buttonLabel: 'API /salud' }));
    }

    const sidebar = container.querySelector('#dashboard-sidebar');
    const backdrop = container.querySelector('#sidebar-backdrop');
    const toggleBtn = container.querySelector('#sidebar-toggle');
    const closeBtn = container.querySelector('#sidebar-close');
    const logoutBtn = container.querySelector('#logout-btn');

    if (toggleBtn && sidebar && backdrop) {
      toggleBtn.addEventListener('click', () => {
        const isOpen = sidebar.classList.toggle('sidebar--open');
        backdrop.classList.toggle('sidebar-backdrop--visible', isOpen);
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeMobileSidebar(container));
    }

    if (backdrop) {
      backdrop.addEventListener('click', () => closeMobileSidebar(container));
    }

    container.querySelectorAll('[data-nav-path]').forEach((link) => {
      link.addEventListener('click', () => closeMobileSidebar(container));
    });

    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        sessionStore.clearSession();
        navigate('/login');
      });
    }
  } else {
    updateDashboardLayout(container, { activePath, sectionTitle });
  }

  return container.querySelector('#dashboard-content');
}

/**
 * Actualiza el enlace activo y el título de la cabecera sin recargar el layout.
 *
 * @param {HTMLElement} container
 * @param {{ activePath: string, sectionTitle: string }} state
 */
export function updateDashboardLayout(container, { activePath, sectionTitle }) {
  const titleEl = container.querySelector('#dashboard-section-title');
  if (titleEl) {
    titleEl.textContent = sectionTitle;
  }

  container.querySelectorAll('[data-nav-path]').forEach((link) => {
    const path = link.getAttribute('data-nav-path');
    link.classList.toggle('nav-item--active', path === activePath);
  });

  closeMobileSidebar(container);
}

/**
 * Renderiza la vista principal del Dashboard (/dashboard) dentro de #dashboard-content.
 *
 * @param {HTMLElement} contentContainer
 */
export function renderDashboardHome(contentContainer) {
  contentContainer.innerHTML = `
    <section class="kpi-grid" aria-label="Indicadores operativos">
      <article class="kpi-card">
        <div class="kpi-card__label">Órdenes activas</div>
        <div class="kpi-card__value">24</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-card__label">Cumplimiento operativo</div>
        <div class="kpi-card__value">94%</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-card__label">Usuarios activos</div>
        <div class="kpi-card__value">4</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-card__label">Incidencias abiertas</div>
        <div class="kpi-card__value">1</div>
      </article>
    </section>

    <section class="card">
      <div class="card__header">
        <h2 class="card__title">Resumen de Trazabilidad</h2>
        <span class="badge badge--success">Operación estable</span>
      </div>
      <div class="usuarios-table-wrap">
        <table class="usuarios-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Proceso</th>
              <th>Área</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            ${RECENT_ACTIVITY.map(
              (item) => `
                <tr>
                  <td><strong>${item.code}</strong></td>
                  <td>${item.process}</td>
                  <td>${item.area}</td>
                  <td>
                    <span class="badge ${item.active ? 'badge--success' : 'badge--danger'}">
                      ${item.active ? 'Completado' : 'Incidencia'}
                    </span>
                  </td>
                </tr>
              `
            ).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

/**
 * Renderiza una vista simple de "Módulo en desarrollo" para secciones futuras.
 *
 * @param {HTMLElement} contentContainer
 * @param {string} moduleTitle
 */
export function renderModuleInDevelopment(contentContainer, moduleTitle) {
  contentContainer.innerHTML = `
    <section class="card module-placeholder" aria-label="${moduleTitle}">
      <span class="badge badge--inactive">Módulo en desarrollo</span>
      <h2 class="module-placeholder__title">${moduleTitle}</h2>
      <p class="module-placeholder__text">
        Esta sección forma parte de la arquitectura operativa de TrazaApp y se encuentra
        actualmente en desarrollo. Puedes navegar a Dashboard o Usuarios sin recargar la página.
      </p>
    </section>
  `;
}
