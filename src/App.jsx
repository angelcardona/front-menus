import React, { useState } from 'react';
import MainContent from './components/MainContent.jsx';
import Sidebar from './components/Sidebar.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';

// Mock data para simular la respuesta de la API
const mockMenuData = {
    id: 1,
    name: "Menú de Ejemplo",
    description: "Una breve lista de platos de muestra.",
    plates: [
        {
            id: 1,
            name: "Hamburguesa Clásica",
            description: "Carne de res de 200g, lechuga, tomate, cebolla caramelizada y queso cheddar en pan brioche.",
            price: 15.50,
            // Eliminamos solo la URL del placeholder de la hamburguesa para que use la imagen local
            special: false
        },
        {
            id: 2,
            name: "Ensalada de Quinoa",
            description: "Quinoa, aguacate, tomate cherry, pepino, cebolla morada y vinagreta de limón.",
            price: 12.00,
            imageUrl: "https://placehold.co/400x300/343a40/ffffff?text=Ensalada",
            special: true
        },
    ]
};

// Contenedor principal de la aplicación
const App = () => {
    // El estado del menú se define aquí, en el componente más alto.
    const [menuData, setMenuData] = useState(mockMenuData);
    // La vista activa por defecto es 'gestor_menus' para que veas el resultado de inmediato.
    const [activeView, setActiveView] = useState('gestor_menus');

    const handleViewChange = (view) => {
        setActiveView(view);
    };

    return (
        <div className="d-flex" style={{ height: "100vh" }}>
            <Sidebar activeView={activeView} onSelectView={handleViewChange} />
            {/* Se pasa el menuData y setMenuData al MainContent */}
            <MainContent activeView={activeView} menuData={menuData} setMenuData={setMenuData} />
        </div>
    );
};

export default App;
