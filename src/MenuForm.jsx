import React, { useState } from 'react';
import DishForm from './DishForm'; // Importa el nuevo componente DishForm
import './MenuForm.css';

const MenuForm = ({ onSaveMenu }) => {
  const [menuData, setMenuData] = useState({
    name: '',
    description: '',
    dishes: [], // Agregamos un array para los platos
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMenuData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleAddDish = (newDish) => {
    setMenuData(prevData => ({
      ...prevData,
      dishes: [...prevData.dishes, { ...newDish, id: prevData.dishes.length + 1 }]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (menuData.name && menuData.dishes.length > 0) {
      onSaveMenu(menuData);
      setMenuData({ name: '', description: '', dishes: [] }); // Limpiar el formulario
    } else {
      alert('El menú debe tener un nombre y al menos un plato.');
    }
  };

  return (
    <div className="menu-form-container">
      <h3 className="menu-form-title">Crear Nuevo Menú</h3>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="menuName">Nombre del Menú</label>
          <input
            type="text"
            id="menuName"
            name="name"
            value={menuData.name}
            onChange={handleChange}
            placeholder="Ej: Menú del Día"
          />
        </div>
        <div className="input-group">
          <label htmlFor="menuDescription">Descripción</label>
          <textarea
            id="menuDescription"
            name="description"
            value={menuData.description}
            onChange={handleChange}
            placeholder="Ej: Plato principal, bebida y postre."
          />
        </div>

        {/* Mostramos la lista de platos añadidos */}
        {menuData.dishes.length > 0 && (
          <div className="dish-list-preview">
            <h4>Platos Añadidos ({menuData.dishes.length})</h4>
            <ul>
              {menuData.dishes.map(dish => (
                <li key={dish.id}>
                  {dish.name} - ${dish.price}
                </li>
              ))}
            </ul>
          </div>
        )}
        
        <DishForm onAddDish={handleAddDish} />

        <button className="menu-form-button" type="submit">Guardar Menú con Platos</button>
      </form>
    </div>
  );
};

export default MenuForm;
