import { createLogo } from '../components/Logo.js';
import { createApiHealthIndicator } from '../components/ApiHealthIndicator.js';
import { createThemeToggle } from '../components/ThemeToggle.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Muestra u oculta el error de validación de un campo del formulario.
 *
 * @param {HTMLInputElement} input
 * @param {HTMLElement} errorEl
 * @param {string} message
 */
function setFieldError(input, errorEl, message) {
  if (message) {
    input.classList.add('form-input--error');
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
  } else {
    input.classList.remove('form-input--error');
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
  }
}

/**
 * Renderiza la vista de Login en la ruta "/login".
 *
 * @param {HTMLElement} container
 * @param {{ navigate: (path: string) => void }} context
 */
export function renderLoginView(container, { navigate }) {
  container.innerHTML = `
    <section class="login-page" aria-label="Inicio de sesión">
      <div class="login-page__theme-toggle" id="login-theme-toggle"></div>

      <div class="login-card">
        <div class="login-card__brand" id="login-brand"></div>

        <div class="login-card__intro">
          <h1 class="login-card__title">Iniciar sesión</h1>
        </div>

        <form class="login-form" id="login-form" novalidate>
          <div class="form-group">
            <label class="form-label" for="login-email">Correo electrónico</label>
            <input
              class="form-input"
              id="login-email"
              name="email"
              type="email"
              placeholder="correo@trazaapp.com"
              autocomplete="username"
            />
            <span class="form-error" id="login-email-error" role="alert"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="login-password">Contraseña</label>
            <input
              class="form-input"
              id="login-password"
              name="password"
              type="password"
              placeholder="••••••••"
              autocomplete="current-password"
            />
            <span class="form-error" id="login-password-error" role="alert"></span>
          </div>

          <button type="submit" class="btn btn--primary btn--full">
            Iniciar sesión
          </button>
        </form>

        <div class="login-card__health" id="login-health"></div>
      </div>
    </section>
  `;

  const themeTarget = container.querySelector('#login-theme-toggle');
  if (themeTarget) {
    themeTarget.appendChild(createThemeToggle());
  }

  const brandTarget = container.querySelector('#login-brand');
  if (brandTarget) {
    brandTarget.appendChild(createLogo({ variant: 'light', size: 'md' }));
  }

  const healthTarget = container.querySelector('#login-health');
  if (healthTarget) {
    healthTarget.appendChild(createApiHealthIndicator());
  }

  const form = container.querySelector('#login-form');
  const emailInput = container.querySelector('#login-email');
  const passwordInput = container.querySelector('#login-password');
  const emailError = container.querySelector('#login-email-error');
  const passwordError = container.querySelector('#login-password-error');

  if (!form || !emailInput || !passwordInput || !emailError || !passwordError) {
    return;
  }

  emailInput.addEventListener('input', () => {
    setFieldError(emailInput, emailError, '');
  });

  passwordInput.addEventListener('input', () => {
    setFieldError(passwordInput, passwordError, '');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    let isValid = true;

    if (!emailValue) {
      setFieldError(emailInput, emailError, 'El correo electrónico es obligatorio.');
      isValid = false;
    } else if (!EMAIL_PATTERN.test(emailValue)) {
      setFieldError(
        emailInput,
        emailError,
        'Ingresa un correo electrónico válido (ejemplo@dominio.com).'
      );
      isValid = false;
    } else {
      setFieldError(emailInput, emailError, '');
    }

    if (!passwordValue) {
      setFieldError(passwordInput, passwordError, 'La contraseña es obligatoria.');
      isValid = false;
    } else {
      setFieldError(passwordInput, passwordError, '');
    }

    if (!isValid) {
      return;
    }

    console.info('[TrazaApp Login] Formulario válido:', {
      email: emailValue,
      password: passwordValue,
    });

    navigate('/dashboard');
  });
}
