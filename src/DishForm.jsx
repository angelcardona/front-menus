import React, { useState } from 'react';
import './DishForm.css';

const DishForm = ({ onAddDish }) => {
  const [dishData, setDishData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDishData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (dishData.name && dishData.price) {
      onAddDish(dishData);
      setDishData({ name: '', description: '', price: '', imageUrl: '' }); // Limpiar formulario
    } else {
      alert('Por favor, ingresa el nombre y el precio del plato.');
    }
  };

  return (
    <div className="dish-form-container">
      <h4 className="dish-form-title">Agregar Plato</h4>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="dishName">Nombre del Plato</label>
          <input
            type="text"
            id="dishName"
            name="name"
            value={dishData.name}
            onChange={handleChange}
            placeholder="Ej: Pasta Carbonara"
          />
        </div>
        <div className="input-group">
          <label htmlFor="dishDescription">Descripción</label>
          <textarea
            id="dishDescription"
            name="description"
            value={dishData.description}
            onChange={handleChange}
            placeholder="Ej: Plato tradicional con panceta, huevo y queso parmesano."
          />
        </div>
        <div className="input-group">
          <label htmlFor="dishPrice">Precio</label>
          <input
            type="number"
            id="dishPrice"
            name="price"
            value={dishData.price}
            onChange={handleChange}
            placeholder="Ej: 15.50"
            step="0.01"
          />
        </div>
        <div className="input-group">
          <label htmlFor="dishImageUrl">URL de la Imagen</label>
          <input
            type="text"
            id="dishImageUrl"
            name="imageUrl"
            value={dishData.imageUrl}
            onChange={handleChange}
            placeholder="Ej: https://ejemplo.com/imagen.jpg"
          />
        </div>
        <button className="dish-form-button" type="submit">Añadir Plato</button>
      </form>
    </div>
  );
};

export default DishForm;
