import { getAuthToken } from '../store/sessionStore.js';

const viteEnv =
  typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : undefined;
const globalApiUrl =
  typeof window !== 'undefined' ? window.__TRAZA_CONFIG__?.API_URL : undefined;

export const API_BASE_URL = (
  viteEnv?.VITE_API_URL ||
  globalApiUrl ||
  'http://localhost:8000'
).replace(/\/+$/, '');

/**
 * Construye la URL completa a partir de un endpoint relativo o absoluto.
 *
 * @param {string} endpoint
 * @returns {string}
 */
function buildUrl(endpoint) {
  if (/^https?:\/\//i.test(endpoint)) {
    return endpoint;
  }
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${API_BASE_URL}${normalizedEndpoint}`;
}

/**
 * Extrae el mensaje de error más descriptivo de una respuesta HTTP fallida.
 *
 * @param {Response} response
 * @returns {Promise<string>}
 */
async function extractErrorMessage(response) {
  const contentType = response.headers.get('content-type') || '';

  try {
    if (contentType.includes('application/json')) {
      const payload = await response.json();
      if (typeof payload?.detail === 'string') return payload.detail;
      if (typeof payload?.message === 'string') return payload.message;
      if (typeof payload?.error === 'string') return payload.error;
    } else {
      const text = await response.text();
      if (text && text.trim()) return text.trim();
    }
  } catch {
    // Ignorar fallo al leer cuerpo de error y usar mensaje HTTP estándar
  }

  return `Error del servidor (HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ''}).`;
}

/**
 * Ejecuta una petición HTTP con Fetch API, encabezados JSON y Bearer token opcional.
 *
 * @param {string} endpoint
 * @param {RequestInit & { body?: unknown }} [options]
 * @returns {Promise<unknown>}
 */
export async function request(endpoint, options = {}) {
  const url = buildUrl(endpoint);
  const token = getAuthToken();

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const fetchOptions = {
    ...options,
    headers,
  };

  if (
    fetchOptions.body !== undefined &&
    fetchOptions.body !== null &&
    typeof fetchOptions.body !== 'string' &&
    !(fetchOptions.body instanceof FormData)
  ) {
    fetchOptions.body = JSON.stringify(fetchOptions.body);
  }

  let response;
  try {
    response = await fetch(url, fetchOptions);
  } catch (networkError) {
    const detail = networkError instanceof Error ? networkError.message : String(networkError);
    const error = new Error(
      `Error de red o CORS al conectar con ${url}: ${detail}`
    );
    error.cause = networkError;
    error.isNetworkError = true;
    throw error;
  }

  if (!response.ok) {
    const message = await extractErrorMessage(response);
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }
  return response.text();
}

export function get(endpoint, options = {}) {
  return request(endpoint, { ...options, method: 'GET' });
}

export function post(endpoint, body, options = {}) {
  return request(endpoint, { ...options, method: 'POST', body });
}

export function put(endpoint, body, options = {}) {
  return request(endpoint, { ...options, method: 'PUT', body });
}

export function del(endpoint, options = {}) {
  return request(endpoint, { ...options, method: 'DELETE' });
}

export const httpClient = {
  API_BASE_URL,
  request,
  get,
  post,
  put,
  del,
};

export default httpClient;
