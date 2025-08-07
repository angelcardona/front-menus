import React from 'react';
import AdminMenuEditor from '../AdminMenuEditor.jsx'; // Importa el componente
import 'bootstrap/dist/css/bootstrap.min.css';

// Otros componentes que ya tienes
const Resumen = () => <div className="p-4"><h2>Resumen</h2><p>Contenido del resumen.</p></div>;
const CrearRestaurante = () => <div className="p-4"><h2>Crear Restaurante</h2><p>Formulario para crear restaurantes.</p></div>;
const Platos = () => <div className="p-4"><h2>Platos</h2><p>Gestión de platos.</p></div>;
const Pedidos = () => <div className="p-4"><h2>Pedidos</h2><p>Lista de pedidos.</p></div>;
const Clientes = () => <div className="p-4"><h2>Clientes</h2><p>Gestión de clientes.</p></div>;
const Configuracion = () => <div className="p-4"><h2>Configuración</h2><p>Configuración general.</p></div>;
const PhoneContainer = ({ menuData }) => {
    // Este componente usa MenuDisplay para renderizar el menú
    // Pasamos el menuData al MenuDisplay dentro del PhonePreview
    return (
        <div className="d-flex justify-content-center align-items-center flex-grow-1">
            <PhonePreview>
                <MenuDisplay menu={menuData} />
            </PhonePreview>
        </div>
    );
};
import PhonePreview from '../PhonePreview.jsx';
import MenuDisplay from '../MenuDisplay.jsx';

const MainContent = ({ activeView, menuData, setMenuData }) => {
  let content;

  switch (activeView) {
    case 'resumen':
      content = <Resumen />;
      break;
    case 'crear_restaurante':
        content = <CrearRestaurante />;
        break;
    case 'gestor_menus':
      // Se pasan menuData y setMenuData al AdminMenuEditor
      content = <AdminMenuEditor menuData={menuData} setMenuData={setMenuData} />;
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
    case 'phone_preview':
        // Aquí pasamos los datos del menú al PhoneContainer para que se visualice el menú
        content = <PhoneContainer menuData={menuData} />;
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
