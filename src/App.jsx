import React, { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import MainContent from './components/MainContent.jsx';
import './App.css';

function App() {
  // Inicializa la vista activa con 'phone_preview' para que se muestre por defecto.
  const [activeView, setActiveView] = useState('phone_preview');

  const handleViewChange = (view) => {
    setActiveView(view);
  };

  return (
    <div className="d-flex" style={{ height: "100vh" }}>
      <Sidebar activeView={activeView} onSelectView={handleViewChange} />
      <MainContent activeView={activeView} />
    </div>
  );
}

export default App;
