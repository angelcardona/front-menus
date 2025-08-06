import React, { useState, useEffect } from 'react';
import './MenuForm.css';

const MenuForm = () => {
    const [menus, setMenus] = useState([]);
    const [newMenuData, setNewMenuData] = useState({
        name: '',
        description: '',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        fetchMenus();
    }, []);

    const fetchMenus = async () => {
        setLoading(true);
        setMessage('');
        try {
            // Este endpoint es solo un placeholder
            const response = await fetch(`http://localhost:8081/menu`);
            if (!response.ok) {
                throw new Error('Error al obtener los menús.');
            }
            const data = await response.json();
            setMenus(data);
        } catch (err) {
            setMessage('Error: ' + err.message);
            setIsError(true);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewMenuData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setIsError(false);

        if (!newMenuData.name) {
            setMessage('Por favor, ingresa el nombre del menú.');
            setIsError(true);
            setLoading(false);
            return;
        }

        try {
            // Este endpoint es solo un placeholder
            const response = await fetch('http://localhost:8081/menu', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newMenuData),
            });

            if (!response.ok) {
                throw new Error('Error al crear el menú. Verifica los datos.');
            }
            
            setNewMenuData({ name: '', description: '' });
            await fetchMenus();
            setMessage('Menú agregado exitosamente!');
        } catch (err) {
            setMessage('Error: ' + err.message);
            setIsError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="menu-form-wrapper">
            <div className="menu-form-container">
                <h2 className="menu-form-title">Gestor de Menús</h2>
                <p className="menu-form-description">
                    Crea y administra los diferentes menús de tu restaurante.
                </p>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="menuName">Nombre del Menú</label>
                        <input
                            type="text"
                            id="menuName"
                            name="name"
                            value={newMenuData.name}
                            onChange={handleInputChange}
                            placeholder="Ej: Menú de Desayuno"
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="menuDescription">Descripción</label>
                        <textarea
                            id="menuDescription"
                            name="description"
                            value={newMenuData.description}
                            onChange={handleInputChange}
                            placeholder="Ej: Menú especial con opciones para la mañana."
                            rows="3"
                        />
                    </div>
                    <button
                        type="submit"
                        className="menu-form-button"
                        disabled={loading}
                    >
                        {loading ? 'Creando...' : 'Crear Menú'}
                    </button>
                </form>
                {message && (
                    <div className={`alert-message ${isError ? 'alert-error' : 'alert-success'}`}>
                        {message}
                    </div>
                )}
            </div>

            <div className="list-container">
                <h2 className="list-title">Menús Existentes ({menus.length})</h2>
                {loading && menus.length === 0 && <p className="text-center">Cargando menús...</p>}
                <div className="menu-grid">
                    {menus.map(menu => (
                        <div key={menu.id} className="item-card">
                            <div>
                                <h3>{menu.name}</h3>
                                <p>{menu.description}</p>
                            </div>
                            <span className="menu-id">ID del Menú: {menu.id}</span>
                        </div>
                    ))}
                </div>
                {menus.length === 0 && !loading && <p className="text-center">No hay menús. ¡Crea uno!</p>}
            </div>
        </div>
    );
};

export default MenuForm;
