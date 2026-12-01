import { getTheme, subscribeTheme, toggleTheme } from '../store/themeStore.js';

const SUN_ICON = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
  </svg>
`;

const MOON_ICON = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
`;

/**
 * Crea el botón reutilizable para alternar entre modo claro y modo oscuro.
 *
 * @returns {HTMLButtonElement}
 */
export function createThemeToggle() {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-toggle';

  let wasConnected = false;
  let unsubscribe = () => {};

  const syncUi = (theme) => {
    if (button.isConnected) {
      wasConnected = true;
    } else if (wasConnected) {
      unsubscribe();
      return;
    }

    const isDark = theme === 'dark';
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute(
      'aria-label',
      isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
    );
    button.title = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
    button.innerHTML = `
      <span class="theme-toggle__icon">${isDark ? SUN_ICON : MOON_ICON}</span>
      <span class="theme-toggle__label">${isDark ? 'Modo claro' : 'Modo oscuro'}</span>
    `;
  };

  syncUi(getTheme());
  unsubscribe = subscribeTheme(syncUi);

  button.addEventListener('click', () => {
    toggleTheme();
  });

  return button;
}
