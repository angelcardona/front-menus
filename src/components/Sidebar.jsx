import React from 'react';

/**
 * @description Componente de la barra lateral con la navegación.
 * Controla la vista actual y los enlaces para cambiarla.
 */
const Sidebar = ({ activeView, onSelectView }) => {
  const getNavLinkClass = (view) => {
    // Clases originales de Bootstrap
    return `nav-link text-white ${activeView === view ? 'active' : ''}`;
  };

  return (
    <div className="d-flex flex-column p-3 text-white bg-dark" style={{ width: "280px" }}>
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
            <svg className="bi me-2" width="16" height="16"><use href="#speedometer2"></use></svg>
            Gestor de Menús
          </a>
        </li>
        <li>
          <a
            href="#"
            className={getNavLinkClass('platos')}
            onClick={() => onSelectView('platos')}
          >
            <svg className="bi me-2" width="16" height="16"><use href="#table"></use></svg>
            Platos
          </a>
        </li>
        <li>
          <a
            href="#"
            className={getNavLinkClass('pedidos')}
            onClick={() => onSelectView('pedidos')}
          >
            <svg className="bi me-2" width="16" height="16"><use href="#grid"></use></svg>
            Pedidos
          </a>
        </li>
        <li>
          <a
            href="#"
            className={getNavLinkClass('clientes')}
            onClick={() => onSelectView('clientes')}
          >
            <svg className="bi me-2" width="16" height="16"><use href="#people-circle"></use></svg>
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
