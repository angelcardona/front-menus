import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Spinner, Alert, ListGroup, Badge } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

// Componente para la visualización del menú en el teléfono (vista del cliente)
const MenuDisplay = ({ menu }) => {
    // Si no hay datos, muestra un mensaje
    if (!menu || !menu.plates || menu.plates.length === 0) {
        return (
            <div className="bg-dark text-light h-100 p-3 d-flex justify-content-center align-items-center text-center">
                <p>El menú está vacío.</p>
            </div>
        );
    }

    return (
        <div className="bg-dark text-light h-100 p-3 overflow-auto">
            <h1 className="h3 text-center my-4">{menu.name}</h1>
            <p className="text-center text-secondary mb-4">{menu.description}</p>
            
            {menu.plates.map(plate => (
                // Renderizado simple: nombre y descripción en texto plano
                <div key={plate.id} className="text-light mb-3">
                    <h5 className="fw-bold">{plate.name}</h5>
                    <p className="text-muted small mb-1">{plate.description}</p>
                    <hr className="bg-secondary" />
                </div>
            ))}
        </div>
    );
};

// Componente esqueleto para el marco de un teléfono móvil.
const PhonePreview = ({ children }) => {
    const phoneFrameStyle = {
        width: '375px',
        height: '812px',
        border: '10px solid #343a40',
        borderRadius: '40px',
        boxShadow: '0 0 20px rgba(0, 0, 0, 0.5)',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#000000',
        display: 'flex',
        flexDirection: 'column'
    };

    return (
        <div style={phoneFrameStyle}>
            {children}
        </div>
    );
};

// Mock data para simular la respuesta de la API
const mockMenuData = {
    id: 1,
    name: "Menú Simple",
    description: "Una breve lista de platos",
    plates: [
        {
            id: 1,
            name: "Plato de Prueba 1",
            description: "Descripción simple del primer plato.",
            price: 10.00,
            imageUrl: "",
            special: false
        },
        {
            id: 2,
            name: "Plato de Prueba 2",
            description: "Descripción simple del segundo plato.",
            price: 15.00,
            imageUrl: "",
            special: false
        },
    ]
};
export default MenuDisplay;