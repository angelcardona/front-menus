import React, { useState, useEffect } from 'react';
import MainContent from './components/MainContent.jsx';
import Sidebar from './components/Sidebar.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'; 


const API_BASE_URL = 'http://localhost:8081';

const App = () => {
    // 1. El estado del menú se define aquí, en el componente padre.
    const [menuData, setMenuData] = useState({ plates: [] });
    const [activeView, setActiveView] = useState('gestor_menus');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchMenuData = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_BASE_URL}/dish/menu/1`);
            if (!response.ok) {
                throw new Error('No se pudo establecer conexión con el servidor.');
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
                // 2. La función setMenuData se pasa al componente hijo MainContent.
                setMenuData={setMenuData}
            />
        </div>
    );
};

export default App;
