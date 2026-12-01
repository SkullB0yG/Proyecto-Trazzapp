import { checkBackendHealth } from '../services/healthService.js';

/**
 * Crea un indicador discreto para probar la conectividad contra GET /salud.
 *
 * @param {Object} [options]
 * @param {string} [options.buttonLabel='Probar conexión API']
 * @returns {HTMLDivElement}
 */
export function createApiHealthIndicator({
  buttonLabel = 'Probar conexión API',
} = {}) {
  const wrapper = document.createElement('div');
  wrapper.className = 'api-health';

  wrapper.innerHTML = `
    <div class="api-health__controls">
      <button type="button" class="api-health__btn">
        <span class="api-health__dot" aria-hidden="true"></span>
        <span class="api-health__btn-text">${buttonLabel}</span>
      </button>
      <span class="api-health__status" aria-live="polite">Sin verificar</span>
    </div>
  `;

  const button = wrapper.querySelector('.api-health__btn');
  const btnText = wrapper.querySelector('.api-health__btn-text');
  const dot = wrapper.querySelector('.api-health__dot');
  const statusEl = wrapper.querySelector('.api-health__status');

  button.addEventListener('click', async () => {
    button.disabled = true;
    btnText.textContent = 'Verificando...';
    dot.className = 'api-health__dot';
    statusEl.className = 'api-health__status';
    statusEl.textContent = 'Consultando /salud...';

    const result = await checkBackendHealth();

    button.disabled = false;
    btnText.textContent = buttonLabel;

    if (result.ok) {
      dot.className = 'api-health__dot api-health__dot--ok';
      statusEl.className = 'api-health__status api-health__status--ok';
      statusEl.textContent = `API OK (${result.baseUrl}/salud)`;
    } else {
      dot.className = 'api-health__dot api-health__dot--error';
      statusEl.className = 'api-health__status api-health__status--error';
      statusEl.textContent = result.error;
    }
  });

  return wrapper;
}
