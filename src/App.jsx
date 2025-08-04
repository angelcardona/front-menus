import React, { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import MainContent from './components/MainContent.jsx';
import './App.css';

function App() {
  const [activeView, setActiveView] = useState('resumen');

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
