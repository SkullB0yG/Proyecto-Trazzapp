/**
 * Renderiza el logotipo oficial de TrazaApp:
 * - Emblema circular azul con motivo geométrico blanco
 * - Nombre "TRAZZAPP" destacando la "A" en azul brillante
 * - Subtítulo "CONTROL Y ORDEN"
 *
 * @param {Object} [options]
 * @param {'light' | 'dark'} [options.variant='light'] - Contexto de fondo ('light' para fondos claros, 'dark' para sidebar oscuro)
 * @param {'sm' | 'md' | 'lg'} [options.size='md'] - Escala del logotipo
 * @param {boolean} [options.showSubtitle=true] - Muestra u oculta el subtítulo "CONTROL Y ORDEN"
 * @returns {HTMLDivElement}
 */
export function createLogo({
  variant = 'light',
  size = 'md',
  showSubtitle = true,
} = {}) {
  const container = document.createElement('div');
  container.className = [
    'traza-logo',
    `traza-logo--${size}`,
    variant === 'dark' ? 'traza-logo--dark' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const subtitleMarkup = showSubtitle
    ? '<span class="traza-logo__subtitle">CONTROL Y ORDEN</span>'
    : '';

  container.innerHTML = `
    <svg
      class="traza-logo__emblem"
      width="54"
      height="54"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="47" stroke="#1D7CF2" stroke-width="1.5" />
      <circle cx="50" cy="50" r="43" fill="#1D7CF2" />

      <g stroke="#FFFFFF" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="50" cy="34" rx="14" ry="20" stroke-width="3.2" transform="rotate(0 50 50)" />
        <ellipse cx="50" cy="34" rx="14" ry="20" stroke-width="3.2" transform="rotate(72 50 50)" />
        <ellipse cx="50" cy="34" rx="14" ry="20" stroke-width="3.2" transform="rotate(144 50 50)" />
        <ellipse cx="50" cy="34" rx="14" ry="20" stroke-width="3.2" transform="rotate(216 50 50)" />
        <ellipse cx="50" cy="34" rx="14" ry="20" stroke-width="3.2" transform="rotate(288 50 50)" />
      </g>

      <g fill="#FFFFFF">
        <path d="M46.5 42 L53.5 42 L51.5 23 L48.5 23 Z" transform="rotate(0 50 50)" />
        <path d="M46.5 42 L53.5 42 L51.5 23 L48.5 23 Z" transform="rotate(72 50 50)" />
        <path d="M46.5 42 L53.5 42 L51.5 23 L48.5 23 Z" transform="rotate(144 50 50)" />
        <path d="M46.5 42 L53.5 42 L51.5 23 L48.5 23 Z" transform="rotate(216 50 50)" />
        <path d="M46.5 42 L53.5 42 L51.5 23 L48.5 23 Z" transform="rotate(288 50 50)" />
        <circle cx="50" cy="50" r="10.5" />
      </g>
      <polygon
        points="50,45 54.3,47.5 54.3,52.5 50,55 45.7,52.5 45.7,47.5"
        fill="#1D7CF2"
      />
    </svg>
    <div class="traza-logo__text">
      <span class="traza-logo__name" aria-label="TRAZZAPP">
        TR<span class="traza-logo__accent">A</span>ZZAPP
      </span>
      ${subtitleMarkup}
    </div>
  `;

  return container;
}

export default createLogo;
