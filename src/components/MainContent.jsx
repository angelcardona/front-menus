import React, { useState } from 'react';
import AdminMenuEditor from '../AdminMenuEditor.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import PhonePreview from '../PhonePreview.jsx';
import MenuDisplay from '../MenuDisplay.jsx';
import FacturaDisplay from '../FacturaDisplay.jsx';

// Los demás componentes se mantienen igual
const Resumen = () => <div className="p-4 text-black"><h2>Resumen</h2><p>Contenido del resumen.</p></div>;
const CrearRestaurante = () => <div className="p-4 text-black"><h2>Crear Restaurante</h2><p>Formulario para crear restaurantes.</p></div>;
const Platos = () => <div className="p-4 text-black"><h2>Platos</h2><p>Gestión de platos.</p></div>;
const Pedidos = () => <div className="p-4 text-black"><h2>Pedidos</h2><p>Lista de pedidos.</p></div>;
const Clientes = () => <div className="p-4 text-black"><h2>Clientes</h2><p>Gestión de clientes.</p></div>;
const Configuracion = () => <div className="p-4 text-black"><h2>Configuración</h2><p>Configuración general.</p></div>;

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

const MainContent = ({ activeView, menuData, setMenuData }) => {
  // ⭐ Estados para manejar la lógica de la factura
  const [orderItems, setOrderItems] = useState([]);
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [generatedInvoice, setGeneratedInvoice] = useState(null);
  // ⭐ Nuevo estado para el toast, ahora es un objeto para forzar la actualización
  const [toast, setToast] = useState(null);

  // ⭐ Nueva función para agregar platos al pedido
  const handleAddPlate = (plate) => {
    // Si no hay un orderId, podríamos crear uno. En un entorno real, esto
    // se haría con una llamada a la API que devuelva el ID del nuevo pedido.
    if (!orderId) {
        setOrderId(106); // Usamos el ID de ejemplo del log del usuario.
    }
    
    // Verificamos si el plato ya existe en el pedido
    const existingPlateIndex = orderItems.findIndex(item => item.dishName === plate.name);

    if (existingPlateIndex > -1) {
        // Si el plato ya existe, actualizamos la cantidad
        const newOrderItems = [...orderItems];
        newOrderItems[existingPlateIndex].quantity += 1;
        setOrderItems(newOrderItems);
    } else {
        // Si el plato es nuevo, lo agregamos al pedido
        setOrderItems(prevItems => [...prevItems, { 
            dishName: plate.name, 
            quantity: 1, 
            price: plate.price 
        }]);
    }
  };

  // ⭐ Función para generar la factura
  const handleGenerateInvoice = async () => {
    setLoading(true);
    setGeneratedInvoice(null);
    setToast(null); // Limpiamos el mensaje de toast antes de la nueva solicitud
    try {
      // ⭐ URL actualizada para usar el puerto 8082
      const response = await fetch(`http://localhost:8082/invoices/${orderId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error('Error al generar la factura');
      }
      const invoice = await response.json();
      setGeneratedInvoice(invoice);
      
      // ⭐ Mostramos el mensaje de éxito en la consola y actualizamos el estado con un objeto
      console.log('Factura creada con éxito.');
      setToast({ message: 'Factura creada con éxito.', id: Date.now() });

      // Una vez generada la factura, reiniciamos el pedido para el siguiente
      setOrderItems([]);
      setOrderId(null);

    } catch (error) {
      console.error('Error:', error);
      setToast({ message: 'Error al generar la factura.', id: Date.now() });
      // Opcional: mostrar un mensaje de error al usuario
    } finally {
      setLoading(false);
    }
  };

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
        // ⭐ Ahora pasa todas las props necesarias para que FacturaDisplay pueda funcionar
        content = <FacturaDisplay 
                    orderItems={orderItems}
                    onGenerateInvoice={handleGenerateInvoice}
                    loading={loading}
                    orderId={orderId}
                    generatedInvoice={generatedInvoice}
                    toast={toast} // ⭐ Pasamos el objeto toast completo
                  />;
        break;
    default:
      content = <Resumen />;
      break;
  }

  return (
    <div className="flex-grow-1 overflow-auto bg-light text-black">
      {content}
    </div>
  );
};

export default MainContent;
