import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

/**
 * @description Componente para mostrar los elementos del menú dentro del esqueleto del teléfono.
 * Esta versión tiene un estilo más elegante y moderno.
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
            <Row xs={1} md={2} className="g-3">
                {menu.plates.map((plate) => (
                    <Col key={plate.id}>
                        <Card className="h-100 bg-light shadow-sm rounded-lg border-0">
                            <Card.Img
                                variant="top"
                                src={plate.imageUrl || "https://placehold.co/400x300/343a40/ffffff?text=Plato"}
                                alt={plate.name}
                                style={{
                                    height: '100px',
                                    objectFit: 'cover',
                                    borderTopLeftRadius: '0.5rem',
                                    borderTopRightRadius: '0.5rem',
                                }}
                            />
                            <Card.Body className="d-flex flex-column">
                                <Card.Title className="h6 fw-bold mb-1">{plate.name}</Card.Title>
                                <Card.Text className="small text-muted flex-grow-1">
                                    {plate.description}
                                </Card.Text>
                                <div className="d-flex justify-content-between align-items-center mt-2">
                                    <span className="fw-bold text-primary">${plate.price.toFixed(2)}</span>
                                    {plate.special && (
                                        <span className="badge bg-warning text-dark">Especial</span>
                                    )}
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