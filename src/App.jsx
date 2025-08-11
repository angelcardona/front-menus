import React, { useState, useEffect } from 'react';
import MainContent from './components/MainContent.jsx';
import Sidebar from './components/Sidebar.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'; 

// URL para el microservicio de platos y menús
const MENU_API_BASE_URL = 'http://localhost:8081';
// URL para el microservicio de pedidos y facturas
const ORDER_API_BASE_URL = 'http://localhost:8082';

const App = () => {
    
    const [menuData, setMenuData] = useState({ plates: [] });
    const [activeView, setActiveView] = useState('gestor_menus');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const [orderId, setOrderId] = useState(null);
    const [orderItems, setOrderItems] = useState([]);

    const createInitialOrder = async () => {
        try {
            const response = await fetch(`${ORDER_API_BASE_URL}/orders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ items: [] })
            });

            if (!response.ok) {
                throw new Error('Error al crear el pedido inicial. Asegúrate de que el backend esté ejecutándose y configurado para CORS.');
            }

            const newOrder = await response.json();
            setOrderId(newOrder.id);
            console.log('Pedido creado con ID:', newOrder.id);
        } catch (err) {
            console.error('Error al crear el pedido:', err.message);
            setError(err.message);
        }
    };

    const handleAddPlate = async (plate) => {
        if (!orderId) {
            console.error('No hay un pedido activo. Creando uno...');
            await createInitialOrder();
            // Reintentar añadir el plato después de crear el pedido
            if (orderId) {
                handleAddPlate(plate);
            }
            return;
        }

        try {
            const orderItemDto = {
                dishId: plate.id,
                dishName: plate.name,
                quantity: 1,
                price: plate.price
            };

            const response = await fetch(`${ORDER_API_BASE_URL}/orders/${orderId}/items`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderItemDto)
            });

            if (!response.ok) {
                throw new Error('Error al añadir el plato al pedido.');
            }

            const updatedOrder = await response.json();
            console.log('Plato añadido al pedido:', updatedOrder);
            
            setOrderItems(updatedOrder.items);

        } catch (err) {
            console.error('Error al añadir plato:', err.message);
            setError(err.message);
        }
    };

    const fetchMenuData = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${MENU_API_BASE_URL}/dish/menu/1`);
            if (!response.ok) {
                throw new Error('No se pudo establecer conexión con el servidor de menú.');
            }
            const data = await response.json();
            setMenuData({ plates: data });
            setError(null);
        } catch (err) {
            console.error('Error al obtener el menú:', err);
            setError(err.message);
            setMenuData({ plates: [] });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMenuData();
        createInitialOrder();
    }, []);

    const handleViewChange = (view) => {
        setActiveView(view);
    };

    return (
        <div className="d-flex" style={{ height: "100vh" }}>
            <Sidebar activeView={activeView} onSelectView={handleViewChange} />
            <MainContent 
                activeView={activeView} 
                menuData={menuData} 
                loading={loading}
                error={error}
                setMenuData={setMenuData}
                handleAddPlate={handleAddPlate}
                orderId={orderId}
                orderItems={orderItems}
            />
        </div>
    );
};

export default App;
