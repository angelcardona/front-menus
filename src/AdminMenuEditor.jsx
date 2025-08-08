import React, { useState } from 'react';
import { Container, Row, Col, Alert, Form, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import MenuDisplay from './MenuDisplay.jsx';
import PhonePreview from './PhonePreview.jsx';

/**
 * @description Componente principal para el dashboard del administrador.
 * Maneja la lógica de añadir platos y muestra la vista previa en el teléfono.
 * @param {object} props - Propiedades del componente.
 * @param {object} props.menuData - El objeto del menú actual.
 * @param {function} props.setMenuData - Función para actualizar el estado del menú.
 */
const AdminMenuEditor = ({ menuData, setMenuData }) => {
    // Estado para manejar los datos del nuevo plato
    const [newPlate, setNewPlate] = useState({
        name: '',
        description: '',
        price: 0,
        imageUrl: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewPlate(prevPlate => ({
            ...prevPlate,
            [name]: value
        }));
    };

    /**
     * @description Maneja la adición de un nuevo plato al menú.
     * Genera un ID único y actualiza el estado del menú.
     */
    const handleAddPlate = () => {
        // Validación básica para evitar platos vacíos
        if (newPlate.name.trim() === '' || newPlate.description.trim() === '') {
            alert('Por favor, completa todos los campos.');
            return;
        }

        const plateToAdd = {
            id: Date.now(), // ID único para el nuevo plato
            ...newPlate,
            price: parseFloat(newPlate.price),
            special: false
        };

        // Actualiza el estado del menú con el nuevo plato
        setMenuData(prevMenuData => ({
            ...prevMenuData,
            plates: [...prevMenuData.plates, plateToAdd]
        }));

        // Limpia el formulario después de agregar el plato
        setNewPlate({
            name: '',
            description: '',
            price: 0,
            imageUrl: ''
        });
    };

    return (
        <div className="d-flex flex-column flex-md-row align-items-center align-items-md-start w-100">
            
            {/* Panel de edición con formulario */}
            <div className="w-100 w-md-50 p-4 bg-white rounded-lg shadow me-md-4 mb-4 mb-md-0">
                <h2 className="h4 fw-bold mb-3">Editor de Menú</h2>
                <Alert variant="info">
                    Usa este formulario para agregar nuevos platos al menú.
                </Alert>

                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Nombre del plato</Form.Label>
                        <Form.Control 
                            type="text" 
                            name="name"
                            placeholder="Ej: Pasta Carbonara" 
                            value={newPlate.name}
                            onChange={handleInputChange}
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Descripción</Form.Label>
                        <Form.Control 
                            as="textarea" 
                            name="description"
                            rows={3} 
                            placeholder="Una deliciosa pasta con salsa cremosa..." 
                            value={newPlate.description}
                            onChange={handleInputChange}
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Precio</Form.Label>
                        <Form.Control 
                            type="number" 
                            name="price"
                            placeholder="15.00" 
                            value={newPlate.price}
                            onChange={handleInputChange}
                        />
                    </Form.Group>
                    <Button variant="primary" onClick={handleAddPlate}>
                        Agregar plato
                    </Button>
                </Form>
            </div>

            {/* Marco del teléfono para la vista previa */}
            <div className="d-flex justify-content-center align-items-center w-100 w-md-50">
                <PhonePreview>
                    <MenuDisplay menu={menuData} />
                </PhonePreview>
            </div>
        </div>
    );
};

export default AdminMenuEditor;
