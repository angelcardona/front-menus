import React from 'react';
// Usa el alias '@' para importar directamente desde 'src'
import MenuForm from '@/MenuForm.jsx';
import DishForm from '@/DishForm.jsx';
// Importamos el componente del formulario con la ruta correcta
import CreateRestaurantForm from '@/CreateRestaurantForm.jsx';

/**
 * @description Componente principal que renderiza el contenido según la vista activa.
 * @param {object} props - Propiedades del componente.
 * @param {string} props.activeView - La vista actual seleccionada desde la barra lateral.
 */
const MainContent = ({ activeView }) => {
  const renderContent = () => {
    switch (activeView) {
      case 'resumen':
        return (
          <div className="row">
            <div className="col-md-6 mb-4">
              <div className="card text-center bg-dark text-white">
                <div className="card-body">
                  <h5 className="card-title">Platos Totales</h5>
                  <p className="card-text fs-1">0</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <div className="card text-center bg-dark text-white">
                <div className="card-body">
                  <h5 className="card-title">Menús Creados</h5>
                  <p className="card-text fs-1">0</p>
                </div>
              </div>
            </div>
          </div>
        );
      // Nuevo caso para renderizar el formulario de creación de restaurante
      case 'crear_restaurante':
        return <CreateRestaurantForm />;
      case 'gestor_menus':
        const handleSaveMenu = (menuData) => {
          console.log('Menú guardado:', menuData);
        };
        return <MenuForm onSaveMenu={handleSaveMenu} />;
      case 'platos':
        const handleSaveDish = (dishData) => {
          console.log('Plato guardado:', dishData);
        };
        return <DishForm onAddDish={handleSaveDish} />;
      case 'pedidos':
        return <div>Contenido de Pedidos</div>;
      case 'clientes':
        return <div>Contenido de Clientes</div>;
      case 'configuracion':
        return <div>Contenido de Configuración</div>;
      default:
        return <div>Selecciona una opción del menú lateral.</div>;
    }
  };

  return (
    <div className="flex-grow-1 p-4">
      {renderContent()}
    </div>
  );
};

export default MainContent;
