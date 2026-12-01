const TOKEN_KEY = 'auth_token';

/**
 * Obtiene el token JWT almacenado en localStorage de forma segura.
 *
 * @returns {string | null}
 */
export function getAuthToken() {
  if (typeof localStorage === 'undefined') return null;
  const token = localStorage.getItem(TOKEN_KEY);
  return token && token.trim() ? token.trim() : null;
}

/**
 * Almacena o limpia el token JWT en localStorage.
 *
 * @param {string | null} token
 */
export function setAuthToken(token) {
  if (typeof localStorage === 'undefined') return;
  if (token && token.trim()) {
    localStorage.setItem(TOKEN_KEY, token.trim());
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

/**
 * Estado base de sesión para la interfaz operativa.
 */
export const sessionStore = {
  role: 'Administrador',
  getToken: getAuthToken,
  setToken: setAuthToken,
  clearSession() {
    setAuthToken(null);
  },
};
