import React, { useState, useEffect } from 'react';
import './DishForm.css';

const DishForm = () => {
    const menuId = 1; // Asumimos un ID de menú por defecto para el ejemplo
    const [dishes, setDishes] = useState([]);
    const [newDishData, setNewDishData] = useState({
        name: '',
        description: '',
        price: '',
        imageUrl: '',
        menuId: menuId,
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        fetchDishes();
    }, [menuId]);

    const fetchDishes = async () => {
        setLoading(true);
        setMessage('');
        try {
            // Este endpoint es solo un placeholder
            const response = await fetch(`http://localhost:8081/dish/menu/${menuId}`);
            if (!response.ok) {
                throw new Error('Error al obtener los platos del menú.');
            }
            const data = await response.json();
            setDishes(data);
        } catch (err) {
            setMessage('Error: ' + err.message);
            setIsError(true);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewDishData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setIsError(false);

        if (!newDishData.name || !newDishData.price) {
            setMessage('Por favor, ingresa el nombre y el precio del plato.');
            setIsError(true);
            setLoading(false);
            return;
        }

        try {
            // Este endpoint es solo un placeholder
            const response = await fetch('http://localhost:8081/dish', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ ...newDishData, price: parseFloat(newDishData.price) }),
            });

            if (!response.ok) {
                throw new Error('Error al crear el plato. Verifica los datos.');
            }
            
            setNewDishData({
                name: '',
                description: '',
                price: '',
                imageUrl: '',
                menuId: menuId,
            });
            await fetchDishes();
            setMessage('Plato agregado exitosamente!');
        } catch (err) {
            setMessage('Error: ' + err.message);
            setIsError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dish-form-wrapper">
            <div className="dish-form-container">
                <h2 className="dish-form-title">Administrador de Platos</h2>
                <p className="dish-form-description">
                    Crea y administra los platos para tu menú.
                </p>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="dishName">Nombre del Plato</label>
                        <input
                            type="text"
                            id="dishName"
                            name="name"
                            value={newDishData.name}
                            onChange={handleInputChange}
                            placeholder="Ej: Pasta Carbonara"
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="dishPrice">Precio</label>
                        <input
                            type="number"
                            id="dishPrice"
                            name="price"
                            value={newDishData.price}
                            onChange={handleInputChange}
                            placeholder="Ej: 15.50"
                            step="0.01"
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="dishDescription">Descripción</label>
                        <textarea
                            id="dishDescription"
                            name="description"
                            value={newDishData.description}
                            onChange={handleInputChange}
                            placeholder="Ej: Plato tradicional con panceta, huevo y queso parmesano."
                            rows="3"
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="dishImageUrl">URL de la Imagen</label>
                        <input
                            type="text"
                            id="dishImageUrl"
                            name="imageUrl"
                            value={newDishData.imageUrl}
                            onChange={handleInputChange}
                            placeholder="Ej: https://ejemplo.com/imagen.jpg"
                        />
                    </div>
                    <button
                        type="submit"
                        className="dish-form-button"
                        disabled={loading}
                    >
                        {loading ? 'Agregando...' : 'Añadir Plato'}
                    </button>
                </form>
                {message && (
                    <div className={`alert-message ${isError ? 'alert-error' : 'alert-success'}`}>
                        {message}
                    </div>
                )}
            </div>

            <div className="list-container">
                <h2 className="list-title">Platos del Menú ({dishes.length})</h2>
                {loading && dishes.length === 0 && <p className="text-center">Cargando platos...</p>}
                <div className="dish-grid">
                    {dishes.map(dish => (
                        <div key={dish.id} className="item-card">
                            <img
                                src={dish.imageUrl || 'https://placehold.co/400x300/2a2a2a/f0f0f0?text=Sin+Imagen'}
                                alt={dish.name}
                                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x300/2a2a2a/f0f0f0?text=Sin+Imagen'; }}
                            />
                            <div className="item-details">
                                <h3>{dish.name}</h3>
                                <p>{dish.description}</p>
                            </div>
                            <span className="price">${dish.price.toFixed(2)}</span>
                        </div>
                    ))}
                </div>
                {dishes.length === 0 && !loading && <p className="text-center">No hay platos en este menú. ¡Agrega uno!</p>}
            </div>
        </div>
    );
};

export default DishForm;
