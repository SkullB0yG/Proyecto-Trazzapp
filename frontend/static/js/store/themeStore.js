const THEME_KEY = 'traza_theme';
const VALID_THEMES = new Set(['light', 'dark']);
const listeners = new Set();

let currentTheme = 'light';

/**
 * Resuelve el tema inicial desde localStorage o preferencia del sistema.
 *
 * @returns {'light' | 'dark'}
 */
function resolveInitialTheme() {
  if (typeof localStorage !== 'undefined') {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved && VALID_THEMES.has(saved)) {
      return saved;
    }
  }

  if (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }

  return 'light';
}

/**
 * Aplica el tema al documento raíz y notifica a los suscriptores.
 *
 * @param {'light' | 'dark'} theme
 */
function applyTheme(theme) {
  currentTheme = VALID_THEMES.has(theme) ? theme : 'light';

  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    document.documentElement.style.colorScheme = currentTheme;
  }

  listeners.forEach((listener) => {
    listener(currentTheme);
  });
}

/**
 * Inicializa el tema al arrancar la aplicación.
 *
 * @returns {'light' | 'dark'}
 */
export function initTheme() {
  const initial = resolveInitialTheme();
  applyTheme(initial);
  return currentTheme;
}

/**
 * Devuelve el tema activo ('light' o 'dark').
 *
 * @returns {'light' | 'dark'}
 */
export function getTheme() {
  return currentTheme;
}

/**
 * Establece y persiste el tema indicado.
 *
 * @param {'light' | 'dark'} theme
 */
export function setTheme(theme) {
  const next = VALID_THEMES.has(theme) ? theme : 'light';
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(THEME_KEY, next);
  }
  applyTheme(next);
}

/**
 * Alterna entre modo claro y modo oscuro.
 *
 * @returns {'light' | 'dark'}
 */
export function toggleTheme() {
  const next = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  return next;
}

/**
 * Suscribe un callback a los cambios de tema y devuelve la función de limpieza.
 *
 * @param {(theme: 'light' | 'dark') => void} listener
 * @returns {() => void}
 */
export function subscribeTheme(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
