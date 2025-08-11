import React from 'react';
import AdminMenuEditor from '../AdminMenuEditor.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import PhonePreview from '../PhonePreview.jsx';
import MenuDisplay from '../MenuDisplay.jsx';
import FacturaDisplay from '../FacturaDisplay.jsx'; // Asegúrate de que esta línea esté presente

// Los demás componentes se mantienen igual
const Resumen = () => <div className="p-4"><h2>Resumen</h2><p>Contenido del resumen.</p></div>;
const CrearRestaurante = () => <div className="p-4"><h2>Crear Restaurante</h2><p>Formulario para crear restaurantes.</p></div>;
const Platos = () => <div className="p-4"><h2>Platos</h2><p>Gestión de platos.</p></div>;
const Pedidos = () => <div className="p-4"><h2>Pedidos</h2><p>Lista de pedidos.</p></div>;
const Clientes = () => <div className="p-4"><h2>Clientes</h2><p>Gestión de clientes.</p></div>;
const Configuracion = () => <div className="p-4"><h2>Configuración</h2><p>Configuración general.</p></div>;

// Componente para la vista previa del teléfono, ahora recibe 'onAddPlate'
const PhoneContainer = ({ menuData, onAddPlate }) => {
    
    return (
        <div className="d-flex justify-content-center align-items-center flex-grow-1">
            <PhonePreview>
                {/* Y lo pasa a MenuDisplay */}
                <MenuDisplay menu={menuData} onAddPlate={onAddPlate} />
            </PhonePreview>
        </div>
    );
};

// ⭐ Cambio clave: MainContent ahora acepta todas las props necesarias
const MainContent = ({ activeView, menuData, setMenuData, handleAddPlate, orderItems }) => {
  let content;

  switch (activeView) {
    case 'resumen':
      content = <Resumen />;
      break;
    case 'crear_restaurante':
        content = <CrearRestaurante />;
        break;
    case 'gestor_menus':
      // ⭐ Pasa 'setMenuData' y 'handleAddPlate' al componente hijo AdminMenuEditor
      content = <AdminMenuEditor menuData={menuData} setMenuData={setMenuData} onAddPlate={handleAddPlate} />;
      break;
    case 'platos':
        content = <Platos />;
        break;
    case 'pedidos':
      content = <Pedidos />;
      break;
    case 'clientes':
        content = <Clientes />;
        break;
    case 'configuracion':
      content = <Configuracion />;
      break;
    case 'visor_menu':
        // ⭐ Pasa 'handleAddPlate' al PhoneContainer
        content = <PhoneContainer menuData={menuData} onAddPlate={handleAddPlate} />;
        break;
    case 'facturas':
        // ⭐ Nuevo caso para facturas, pasa 'orderItems'
        content = <FacturaDisplay orderItems={orderItems} />;
        break;
    default:
      content = <Resumen />;
      break;
  }

  return (
    <div className="flex-grow-1 overflow-auto bg-light">
      {content}
    </div>
  );
};

export default MainContent;
