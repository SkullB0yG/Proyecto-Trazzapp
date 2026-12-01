import { API_BASE_URL, get } from './httpClient.js';

/**
 * Verifica el estado de salud del backend realizando GET /salud.
 * Registra el resultado en consola y devuelve un objeto con el diagnóstico.
 *
 * @returns {Promise<{ ok: boolean, baseUrl: string, data?: unknown, error?: string }>}
 */
export async function checkBackendHealth() {
  try {
    const data = await get('/salud');
    console.info('[TrazaApp API /salud] OK:', data);
    return {
      ok: true,
      baseUrl: API_BASE_URL,
      data,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Error desconocido al consultar /salud.';
    console.error('[TrazaApp API /salud] Error:', message);
    return {
      ok: false,
      baseUrl: API_BASE_URL,
      error: message,
    };
  }
}
