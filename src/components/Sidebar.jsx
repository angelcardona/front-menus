// Archivo: src/components/Sidebar.jsx
import React from 'react';

const Sidebar = ({ activeView, onSelectView }) => {
  const getNavLinkClass = (view) => {
    return `nav-link text-white ${activeView === view ? 'active' : ''}`;
  };

  // Iconos SVG con un estilo más moderno
  const SvgIcons = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="d-none">
      <symbol id="home" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </symbol>
      <symbol id="plus-circle" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="16"/>
        <line x1="8" y1="12" x2="16" y2="12"/>
      </symbol>
      <symbol id="gauge" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 14-4-4"/>
        <path d="M3.34 19.16a7 7 0 0 1 14.82 0"/>
        <path d="M12 12a7 7 0 0 1 6.7-10.7"/>
        <path d="M12 12a7 7 0 0 0-6.7 10.7"/>
        <path d="M12 12A2 2 0 0 0 10 10"/>
      </symbol>
      <symbol id="fork-knife" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 15v5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-5"/>
        <path d="M11 13a3 3 0 0 1-3-3V3h3"/>
        <path d="M15 11v9a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-9"/>
        <path d="M15 9a3 3 0 0 1-3-3V3h3"/>
        <path d="M18 11v9a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-9"/>
        <path d="M18 9a3 3 0 0 1-3-3V3h3"/>
      </symbol>
      <symbol id="list" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" y1="6" x2="21" y2="6"/>
        <line x1="8" y1="12" x2="21" y2="12"/>
        <line x1="8" y1="18" x2="21" y2="18"/>
        <line x1="3" y1="6" x2="3.01" y2="6"/>
        <line x1="3" y1="12" x2="3.01" y2="12"/>
        <line x1="3" y1="18" x2="3.01" y2="18"/>
      </symbol>
      <symbol id="receipt" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v6h-3V2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2h-12a2 2 0 0 1-2-2v-6h3v6"/>
        <path d="M16 11V2h5v20h-5V11"/>
        <path d="M13 14H8a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h5"/>
        <line x1="9" y1="11" x2="12" y2="11"/>
        <line x1="9" y1="15" x2="12" y2="15"/>
      </symbol>
      <symbol id="users" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </symbol>
      <symbol id="gear" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83l-2.67 2.67a2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0L3.4 19.4a2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83l2.67-2.67a2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0l2.67 2.67a2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82z"/>
      </symbol>
    </svg>
  );

  return (
    <div className="d-flex flex-column p-3 text-white bg-dark" style={{ width: "280px" }}>
      <SvgIcons />
      <a href="#" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
        <span className="fs-4">Menu App</span>
      </a>
      <hr />
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <a
            href="#"
            className={getNavLinkClass('resumen')}
            onClick={() => onSelectView('resumen')}
          >
            <svg className="bi me-2" width="16" height="16"><use href="#home"></use></svg>
            Resumen
          </a>
        </li>
        <li>
          <a
            href="#"
            className={getNavLinkClass('crear_restaurante')}
            onClick={() => onSelectView('crear_restaurante')}
          >
            <svg className="bi me-2" width="16" height="16"><use href="#plus-circle"></use></svg>
            Crear Restaurante
          </a>
        </li>
        <li>
          <a
            href="#"
            className={getNavLinkClass('gestor_menus')}
            onClick={() => onSelectView('gestor_menus')}
          >
            <svg className="bi me-2" width="16" height="16"><use href="#gauge"></use></svg>
            Gestor de Menús
          </a>
        </li>
        <li>
          <a
            href="#"
            className={getNavLinkClass('platos')}
            onClick={() => onSelectView('platos')}
          >
            <svg className="bi me-2" width="16" height="16"><use href="#fork-knife"></use></svg>
            Platos
          </a>
        </li>
        <li>
          <a
            href="#"
            className={getNavLinkClass('pedidos')}
            onClick={() => onSelectView('pedidos')}
          >
            <svg className="bi me-2" width="16" height="16"><use href="#list"></use></svg>
            Pedidos
          </a>
        </li>
        <li>
          <a
            href="#"
            className={getNavLinkClass('facturas')}
            onClick={() => onSelectView('facturas')}
          >
            <svg className="bi me-2" width="16" height="16"><use href="#receipt"></use></svg>
            Facturas
          </a>
        </li>
        <li>
          <a
            href="#"
            className={getNavLinkClass('clientes')}
            onClick={() => onSelectView('clientes')}
          >
            <svg className="bi me-2" width="16" height="16"><use href="#users"></use></svg>
            Clientes
          </a>
        </li>
        <li>
          <a
            href="#"
            className={getNavLinkClass('configuracion')}
            onClick={() => onSelectView('configuracion')}
          >
            <svg className="bi me-2" width="16" height="16"><use href="#gear"></use></svg>
            Configuración
          </a>
        </li>
      </ul>
      <hr />
      <div className="text-white">
        <strong>Versión 1.0.0</strong>
      </div>
    </div>
  );
};

export default Sidebar;
