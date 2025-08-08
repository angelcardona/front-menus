import React, { useState, useEffect } from 'react';
import MainContent from './components/MainContent.jsx';
import Sidebar from './components/Sidebar.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'; 


const API_BASE_URL = 'http://localhost:8081';

const App = () => {
    // Estado para almacenar los datos del menú
    const [menuData, setMenuData] = useState({ plates: [] });
    // Estado para el manejo de vistas
    const [activeView, setActiveView] = useState('gestor_menus');
    // Estados para el manejo de la carga y errores de la API
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Función para obtener los datos del menú de la API
    const fetchMenuData = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_BASE_URL}/dish/menu/1`);
            if (!response.ok) {
                // Ahora, en lugar de lanzar un error, manejamos la falta de datos
                // y establecemos el estado del error para mostrar un mensaje amigable
                throw new Error('No se pudo establecer conexión con el servidor. Por favor, asegúrate de que el backend esté en ejecución.');
            }
            const data = await response.json();
            // La API devuelve una lista de platos, la asignamos al estado
            setMenuData({ plates: data });
            setError(null);
        } catch (err) {
            console.error('Error al obtener el menú:', err);
            setError(err.message);
            setMenuData({ plates: [] }); // Aseguramos que el menú se muestre vacío en caso de error
        } finally {
            setLoading(false);
        }
    };

    // Usamos useEffect para cargar los datos del menú cuando el componente se monta
    useEffect(() => {
        fetchMenuData();
    }, []);

    const handleViewChange = (view) => {
        setActiveView(view);
    };

    // La aplicación ahora siempre renderiza la estructura completa.
    // Los estados de carga y error se pasan a MainContent para ser manejados internamente.
    return (
        <div className="d-flex" style={{ height: "100vh" }}>
            <Sidebar activeView={activeView} onSelectView={handleViewChange} />
            <MainContent 
                activeView={activeView} 
                menuData={menuData} 
                loading={loading}
                error={error}
                onPlateAdded={fetchMenuData} 
            />
        </div>
    );
};

export default App;
