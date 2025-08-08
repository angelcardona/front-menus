import React from 'react';
import { Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
// Importación de la imagen local desde la carpeta 'assets'.
// La ruta es relativa al archivo MenuDisplay.jsx.
// Corregido: La ruta correcta es './assets/hamburguesa.jpeg' porque el componente y la carpeta están al mismo nivel.
import hamburguesa from './assets/hamburguesa.jpeg';

/**
 * @description Componente para mostrar los elementos del menú con un estilo de restaurante moderno.
 * @param {object} props - Propiedades del componente.
 * @param {object} props.menu - Objeto del menú con una lista de platos.
 */
const MenuDisplay = ({ menu }) => {
    if (!menu || !menu.plates || menu.plates.length === 0) {
        return (
            <div className="p-3 text-center text-white-50">
                <p>El menú está vacío. Agrega platos para verlos aquí.</p>
            </div>
        );
    }

    return (
        <div className="p-4" style={{ backgroundColor: '#1E1E1E' }}>
            <h3 className="text-white text-center mb-4 font-italic" style={{ fontFamily: 'serif' }}>{menu.name}</h3>
            {menu.plates.map((plate) => (
                // Usamos una tarjeta con un diseño más moderno y atractivo.
                <Card key={plate.id} className="mb-3 shadow-sm rounded-lg" style={{ backgroundColor: '#2D2D2D', color: '#E0E0E0', border: 'none' }}>
                    {/* La imagen ahora es más grande y ocupa la parte superior de la tarjeta */}
                    {/* Se usa la imagen local si plate.imageUrl no existe o es una cadena vacía. */}
                    <Card.Img
                        variant="top"
                        src={plate.imageUrl && plate.imageUrl.trim() !== '' ? plate.imageUrl : hamburguesa}
                        alt={plate.name}
                        style={{ height: '200px', objectFit: 'cover', borderRadius: '0.5rem 0.5rem 0 0' }}
                    />
                    <Card.Body>
                        <div className="d-flex justify-content-between align-items-center">
                            {/* El nombre del plato ahora es un párrafo con un tamaño de fuente más pequeño para resaltar la imagen */}
                            <p className="mb-0 fw-bold" style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' }}>{plate.name}</p>
                            <span className="text-warning">${plate.price.toFixed(2)}</span>
                        </div>
                        {/* La descripción es más pequeña para darle más protagonismo a la imagen */}
                        <p className="mt-2 mb-0 text-muted" style={{ fontSize: '0.8em' }}>{plate.description}</p>
                    </Card.Body>
                </Card>
            ))}
        </div>
    );
};

export default MenuDisplay;
