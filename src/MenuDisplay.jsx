import React from 'react';
import { Card, Row, Col, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import burgerImage from './assets/hamburguesa.jpeg'; // Importación de la imagen local

/**
 * @description Componente para mostrar los elementos del menú dentro del esqueleto del teléfono.
 * Esta versión tiene un estilo más elegante y moderno con los nuevos requisitos.
 * @param {object} props - Propiedades del componente.
 * @param {object} props.menu - Objeto del menú con una lista de platos.
 */
const MenuDisplay = ({ menu }) => {
    // Si no hay datos de menú, muestra un mensaje de carga o de placeholder
    if (!menu || !menu.plates || menu.plates.length === 0) {
        return (
            <div className="p-3 text-center text-white-50">
                <p>El menú está vacío. Agrega platos para verlos aquí.</p>
            </div>
        );
    }

    return (
        <div className="p-3">
            <h3 className="text-white text-center mb-4">{menu.name}</h3>
            {/* Usamos Row y Col de Bootstrap para crear una cuadrícula de una columna */}
            <Row xs={1} className="g-3">
                {menu.plates.map((plate, index) => (
                    <Col key={plate.id}>
                        {/* Tarjeta con un diseño elegante para cada plato */}
                        {/* Se ajusta el fondo para mejor contraste y se añaden esquinas redondeadas */}
                        <Card className="h-100 shadow-sm rounded-lg border-0" style={{ backgroundColor: '#2D2D2D', color: '#E0E0E0' }}>
                            <Card.Img
                                variant="top"
                                // Usamos la imagen importada para el primer plato, y un placeholder para los demás
                                src={index === 0 ? burgerImage : plate.imageUrl || "https://placehold.co/400x300/343a40/ffffff?text=Imagen"}
                                alt={plate.name}
                                style={{
                                    height: '200px', // Aumento de altura de la imagen para que sea más prominente
                                    objectFit: 'cover',
                                    borderTopLeftRadius: '0.5rem',
                                    borderTopRightRadius: '0.5rem',
                                }}
                            />
                            <Card.Body className="d-flex flex-column">
                                <Card.Title className="h6 fw-bold mb-1">{plate.name}</Card.Title>
                                {/* Se cambia el color del texto de la descripción a blanco para mejor contraste */}
                                <Card.Text className="small flex-grow-1" style={{ color: '#FFFFFF' }}>
                                    {plate.description}
                                </Card.Text>
                                <div className="d-flex justify-content-between align-items-center mt-2">
                                    <span className="fw-bold text-warning">${plate.price.toFixed(2)}</span>
                                    {plate.special && (
                                        <span className="badge bg-warning text-dark"></span>
                                    )}
                                    {/* Botón para añadir orden, con un estilo pequeño y un color rojo que resalta */}
                                    <Button variant="danger" size="sm" className="ms-auto" style={{ backgroundColor: '#dc3545', borderColor: '#dc3545' }}>
                                        Add
                                    </Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default MenuDisplay;
