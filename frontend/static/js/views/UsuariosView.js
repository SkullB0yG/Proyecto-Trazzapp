/**
 * Datos de prueba (mock) listos para conectarse al endpoint de usuarios del backend.
 */
const MOCK_USERS = [
  {
    name: 'Carlos Mendoza',
    email: 'cmendoza@trazaapp.com',
    role: 'Administrador',
    status: 'Activo',
  },
  {
    name: 'Laura Gómez',
    email: 'lgomez@trazaapp.com',
    role: 'Supervisor',
    status: 'Activo',
  },
  {
    name: 'Andrés Silva',
    email: 'asilva@trazaapp.com',
    role: 'Operario',
    status: 'Activo',
  },
  {
    name: 'Sofía Ramírez',
    email: 'sramirez@trazaapp.com',
    role: 'Operario',
    status: 'Inactivo',
  },
  {
    name: 'Miguel Torres',
    email: 'mtorres@trazaapp.com',
    role: 'Supervisor',
    status: 'Activo',
  },
];

/**
 * Renderiza la vista de Usuarios de solo lectura (/dashboard/usuarios).
 *
 * @param {HTMLElement} container
 */
export function renderUsuariosView(container) {
  container.innerHTML = `
    <section class="usuarios-view" aria-label="Gestión de Usuarios">
      <div class="usuarios-header">
        <div>
          <span class="usuarios-header__eyebrow">Usuarios</span>
          <h2 class="usuarios-header__title">Gestión de Usuarios</h2>
          <p class="usuarios-header__subtitle">
            Directorio de cuentas y roles operativos registrados (solo lectura)
          </p>
        </div>
      </div>

      <div class="card usuarios-table-card">
        <div class="usuarios-table-wrap">
          <table class="usuarios-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              ${MOCK_USERS.map((user) => {
                const isActive = user.status === 'Activo';
                const badgeClass = isActive ? 'badge--active' : 'badge--inactive';

                return `
                  <tr>
                    <td class="usuarios-table__name">${user.name}</td>
                    <td class="usuarios-table__email">${user.email}</td>
                    <td>${user.role}</td>
                    <td>
                      <span class="badge ${badgeClass}">${user.status}</span>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}
