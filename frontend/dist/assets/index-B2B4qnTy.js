(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(s){if(s.ep)return;s.ep=!0;const o=a(s);fetch(s.href,o)}})();function q({variant:e="light",size:t="md",showSubtitle:a=!0}={}){const r=document.createElement("div");r.className=["traza-logo",`traza-logo--${t}`,e==="dark"?"traza-logo--dark":""].filter(Boolean).join(" ");const s=a?'<span class="traza-logo__subtitle">CONTROL Y ORDEN</span>':"";return r.innerHTML=`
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
      ${s}
    </div>
  `,r}const w="auth_token";function N(){if(typeof localStorage>"u")return null;const e=localStorage.getItem(w);return e&&e.trim()?e.trim():null}function x(e){typeof localStorage>"u"||(e&&e.trim()?localStorage.setItem(w,e.trim()):localStorage.removeItem(w))}const M={role:"Administrador",getToken:N,setToken:x,clearSession(){x(null)}},I={VITE_API_URL:"http://localhost:8000"},y=typeof import.meta<"u"&&I?I:void 0;var z;const V=typeof window<"u"?(z=window.__TRAZA_CONFIG__)==null?void 0:z.API_URL:void 0,k=((y==null?void 0:y.VITE_API_URL)||V||"http://localhost:8000").replace(/\/+$/,"");function Z(e){if(/^https?:\/\//i.test(e))return e;const t=e.startsWith("/")?e:`/${e}`;return`${k}${t}`}async function K(e){const t=e.headers.get("content-type")||"";try{if(t.includes("application/json")){const a=await e.json();if(typeof(a==null?void 0:a.detail)=="string")return a.detail;if(typeof(a==null?void 0:a.message)=="string")return a.message;if(typeof(a==null?void 0:a.error)=="string")return a.error}else{const a=await e.text();if(a&&a.trim())return a.trim()}}catch{}return`Error del servidor (HTTP ${e.status}${e.statusText?` ${e.statusText}`:""}).`}async function G(e,t={}){const a=Z(e),r=N(),s={"Content-Type":"application/json",Accept:"application/json",...t.headers||{}};r&&(s.Authorization=`Bearer ${r}`);const o={...t,headers:s};o.body!==void 0&&o.body!==null&&typeof o.body!="string"&&!(o.body instanceof FormData)&&(o.body=JSON.stringify(o.body));let i;try{i=await fetch(a,o)}catch(n){const d=n instanceof Error?n.message:String(n),u=new Error(`Error de red o CORS al conectar con ${a}: ${d}`);throw u.cause=n,u.isNetworkError=!0,u}if(!i.ok){const n=await K(i),d=new Error(n);throw d.status=i.status,d}return i.status===204?null:(i.headers.get("content-type")||"").includes("application/json")?i.json():i.text()}function Y(e,t={}){return G(e,{...t,method:"GET"})}async function W(){try{const e=await Y("/salud");return console.info("[TrazaApp API /salud] OK:",e),{ok:!0,baseUrl:k,data:e}}catch(e){const t=e instanceof Error?e.message:"Error desconocido al consultar /salud.";return console.error("[TrazaApp API /salud] Error:",t),{ok:!1,baseUrl:k,error:t}}}function D({buttonLabel:e="Probar conexión API"}={}){const t=document.createElement("div");t.className="api-health",t.innerHTML=`
    <div class="api-health__controls">
      <button type="button" class="api-health__btn">
        <span class="api-health__dot" aria-hidden="true"></span>
        <span class="api-health__btn-text">${e}</span>
      </button>
      <span class="api-health__status" aria-live="polite">Sin verificar</span>
    </div>
  `;const a=t.querySelector(".api-health__btn"),r=t.querySelector(".api-health__btn-text"),s=t.querySelector(".api-health__dot"),o=t.querySelector(".api-health__status");return a.addEventListener("click",async()=>{a.disabled=!0,r.textContent="Verificando...",s.className="api-health__dot",o.className="api-health__status",o.textContent="Consultando /salud...";const i=await W();a.disabled=!1,r.textContent=e,i.ok?(s.className="api-health__dot api-health__dot--ok",o.className="api-health__status api-health__status--ok",o.textContent=`API OK (${i.baseUrl}/salud)`):(s.className="api-health__dot api-health__dot--error",o.className="api-health__status api-health__status--error",o.textContent=i.error)}),t}const R="traza_theme",E=new Set(["light","dark"]),S=new Set;let m="light";function J(){if(typeof localStorage<"u"){const e=localStorage.getItem(R);if(e&&E.has(e))return e}return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function U(e){m=E.has(e)?e:"light",typeof document<"u"&&document.documentElement&&(document.documentElement.setAttribute("data-theme",m),document.documentElement.style.colorScheme=m),S.forEach(t=>{t(m)})}function Q(){const e=J();return U(e),m}function X(){return m}function ee(e){const t=E.has(e)?e:"light";typeof localStorage<"u"&&localStorage.setItem(R,t),U(t)}function te(){const e=m==="dark"?"light":"dark";return ee(e),e}function ae(e){return S.add(e),()=>S.delete(e)}const re=`
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
  </svg>
`,oe=`
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
`;function F(){const e=document.createElement("button");e.type="button",e.className="theme-toggle";let t=!1,a=()=>{};const r=s=>{if(e.isConnected)t=!0;else if(t){a();return}const o=s==="dark";e.setAttribute("aria-pressed",String(o)),e.setAttribute("aria-label",o?"Cambiar a modo claro":"Cambiar a modo oscuro"),e.title=o?"Cambiar a modo claro":"Cambiar a modo oscuro",e.innerHTML=`
      <span class="theme-toggle__icon">${o?re:oe}</span>
      <span class="theme-toggle__label">${o?"Modo claro":"Modo oscuro"}</span>
    `};return r(X()),a=ae(r),e.addEventListener("click",()=>{te()}),e}const se=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function b(e,t,a){a?(e.classList.add("form-input--error"),e.setAttribute("aria-invalid","true"),t.textContent=a):(e.classList.remove("form-input--error"),e.removeAttribute("aria-invalid"),t.textContent="")}function ie(e,{navigate:t}){e.innerHTML=`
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
  `;const a=e.querySelector("#login-theme-toggle");a&&a.appendChild(F());const r=e.querySelector("#login-brand");r&&r.appendChild(q({variant:"light",size:"md"}));const s=e.querySelector("#login-health");s&&s.appendChild(D());const o=e.querySelector("#login-form"),i=e.querySelector("#login-email"),c=e.querySelector("#login-password"),n=e.querySelector("#login-email-error"),d=e.querySelector("#login-password-error");!o||!i||!c||!n||!d||(i.addEventListener("input",()=>{b(i,n,"")}),c.addEventListener("input",()=>{b(c,d,"")}),o.addEventListener("submit",u=>{u.preventDefault();const f=i.value.trim(),h=c.value.trim();let p=!0;f?se.test(f)?b(i,n,""):(b(i,n,"Ingresa un correo electrónico válido (ejemplo@dominio.com)."),p=!1):(b(i,n,"El correo electrónico es obligatorio."),p=!1),h?b(c,d,""):(b(c,d,"La contraseña es obligatoria."),p=!1),p&&(console.info("[TrazaApp Login] Formulario válido:",{email:f,password:h}),t("/dashboard"))}))}const $=[{path:"/dashboard",label:"Dashboard",section:"principal"},{path:"/dashboard/usuarios",label:"Usuarios",section:"principal"},{path:"/dashboard/solicitudes",label:"Solicitudes",section:"modulos",inDevelopment:!0},{path:"/dashboard/ordenes",label:"Órdenes",section:"modulos",inDevelopment:!0},{path:"/dashboard/procesos",label:"Procesos",section:"modulos",inDevelopment:!0},{path:"/dashboard/productos",label:"Productos / Plantillas",section:"modulos",inDevelopment:!0},{path:"/dashboard/configuracion",label:"Configuración",section:"modulos",inDevelopment:!0}],ne=[{code:"OP-1042",process:"Recepción de inventario central",area:"Logística Norte",active:!0},{code:"OP-1043",process:"Verificación de lote #B-209",area:"Control Interno",active:!1},{code:"OP-1044",process:"Despacho programado Turno B",area:"Operaciones",active:!0}];function v(e){const t=e.querySelector("#dashboard-sidebar"),a=e.querySelector("#sidebar-backdrop"),r=e.querySelector("#sidebar-toggle");t&&t.classList.remove("sidebar--open"),a&&a.classList.remove("sidebar-backdrop--visible"),r&&r.setAttribute("aria-expanded","false")}function le(e,{navigate:t,activePath:a,sectionTitle:r}){if(e.querySelector('[data-layout="dashboard"]'))de(e,{activePath:a,sectionTitle:r});else{const o=$.filter(l=>l.section==="principal"),i=$.filter(l=>l.section==="modulos"),c=l=>`
      <a
        href="${l.path}"
        data-link
        data-nav-path="${l.path}"
        class="nav-item ${l.path===a?"nav-item--active":""}"
      >
        <span>${l.label}</span>
        ${l.inDevelopment?'<span class="nav-item__tag">Pronto</span>':""}
      </a>
    `;e.innerHTML=`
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
            ${o.map(c).join("")}

            <span class="sidebar__section-label">Módulos operativos</span>
            ${i.map(c).join("")}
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
                <h1 class="topbar__title" id="dashboard-section-title">${r}</h1>
              </div>
            </div>

            <div class="topbar__right">
              <div id="topbar-health"></div>
              <span class="user-role-pill" title="Rol de usuario actual">
                <span class="user-role-pill__dot" aria-hidden="true"></span>
                <span>${M.role}</span>
              </span>
              <div id="topbar-theme-toggle"></div>
            </div>
          </header>

          <main id="dashboard-content" class="dashboard-content"></main>
        </div>
      </div>
    `;const n=e.querySelector("#sidebar-brand");n&&n.appendChild(q({variant:"dark",size:"sm"}));const d=e.querySelector("#topbar-theme-toggle");d&&d.appendChild(F());const u=e.querySelector("#topbar-health");u&&u.appendChild(D({buttonLabel:"API /salud"}));const f=e.querySelector("#dashboard-sidebar"),h=e.querySelector("#sidebar-backdrop"),p=e.querySelector("#sidebar-toggle"),A=e.querySelector("#sidebar-close"),C=e.querySelector("#logout-btn");p&&f&&h&&p.addEventListener("click",()=>{const l=f.classList.toggle("sidebar--open");h.classList.toggle("sidebar-backdrop--visible",l),p.setAttribute("aria-expanded",String(l))}),A&&A.addEventListener("click",()=>v(e)),h&&h.addEventListener("click",()=>v(e)),e.querySelectorAll("[data-nav-path]").forEach(l=>{l.addEventListener("click",()=>v(e))}),C&&C.addEventListener("click",()=>{M.clearSession(),t("/login")})}return e.querySelector("#dashboard-content")}function de(e,{activePath:t,sectionTitle:a}){const r=e.querySelector("#dashboard-section-title");r&&(r.textContent=a),e.querySelectorAll("[data-nav-path]").forEach(s=>{const o=s.getAttribute("data-nav-path");s.classList.toggle("nav-item--active",o===t)}),v(e)}function ce(e){e.innerHTML=`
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
            ${ne.map(t=>`
                <tr>
                  <td><strong>${t.code}</strong></td>
                  <td>${t.process}</td>
                  <td>${t.area}</td>
                  <td>
                    <span class="badge ${t.active?"badge--success":"badge--danger"}">
                      ${t.active?"Completado":"Incidencia"}
                    </span>
                  </td>
                </tr>
              `).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `}function g(e,t){e.innerHTML=`
    <section class="card module-placeholder" aria-label="${t}">
      <span class="badge badge--inactive">Módulo en desarrollo</span>
      <h2 class="module-placeholder__title">${t}</h2>
      <p class="module-placeholder__text">
        Esta sección forma parte de la arquitectura operativa de TrazaApp y se encuentra
        actualmente en desarrollo. Puedes navegar a Dashboard o Usuarios sin recargar la página.
      </p>
    </section>
  `}const ue=[{name:"Carlos Mendoza",email:"cmendoza@trazaapp.com",role:"Administrador",status:"Activo"},{name:"Laura Gómez",email:"lgomez@trazaapp.com",role:"Supervisor",status:"Activo"},{name:"Andrés Silva",email:"asilva@trazaapp.com",role:"Operario",status:"Activo"},{name:"Sofía Ramírez",email:"sramirez@trazaapp.com",role:"Operario",status:"Inactivo"},{name:"Miguel Torres",email:"mtorres@trazaapp.com",role:"Supervisor",status:"Activo"}];function pe(e){e.innerHTML=`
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
              ${ue.map(t=>{const r=t.status==="Activo"?"badge--active":"badge--inactive";return`
                  <tr>
                    <td class="usuarios-table__name">${t.name}</td>
                    <td class="usuarios-table__email">${t.email}</td>
                    <td>${t.role}</td>
                    <td>
                      <span class="badge ${r}">${t.status}</span>
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `}const P="/login",j={"/login":{type:"public",render:e=>ie(e,{navigate:T})},"/dashboard":{type:"dashboard",title:"Dashboard",render:e=>ce(e)},"/dashboard/usuarios":{type:"dashboard",title:"Usuarios",render:e=>pe(e)},"/dashboard/solicitudes":{type:"dashboard",title:"Solicitudes",render:e=>g(e,"Solicitudes")},"/dashboard/ordenes":{type:"dashboard",title:"Órdenes",render:e=>g(e,"Órdenes")},"/dashboard/procesos":{type:"dashboard",title:"Procesos",render:e=>g(e,"Procesos")},"/dashboard/productos":{type:"dashboard",title:"Productos / Plantillas",render:e=>g(e,"Productos / Plantillas")},"/dashboard/configuracion":{type:"dashboard",title:"Configuración",render:e=>g(e,"Configuración")}};let _=null;function B(e){return!e||e==="/"?"/":e.length>1&&e.endsWith("/")?e.slice(0,-1):e}function H(e){const t=B(e);return t==="/"||!Object.prototype.hasOwnProperty.call(j,t)?{path:P,redirected:t!==P||t==="/"}:{path:t,redirected:!1}}function L(e){if(!_)return;const{path:t,redirected:a}=H(e);a&&window.history.replaceState(null,"",t);const r=j[t];if(r.type==="dashboard"){const s=le(_,{navigate:T,activePath:t,sectionTitle:r.title});s&&r.render(s);return}r.render(_)}function T(e,{replace:t=!1}={}){const{path:a}=H(e);B(window.location.pathname)!==a&&(t?window.history.replaceState(null,"",a):window.history.pushState(null,"",a)),L(a)}function he(e){_=e,window.addEventListener("popstate",()=>{L(window.location.pathname)}),document.addEventListener("click",t=>{const a=t.target.closest("a[data-link]");if(!a)return;const r=a.getAttribute("href");!r||!r.startsWith("/")||(t.preventDefault(),T(r))}),L(window.location.pathname)}Q();const O=document.getElementById("app");O&&he(O);
