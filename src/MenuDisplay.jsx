// Archivo: src/components/MenuDisplay.jsx
import React from 'react';
import { Card, Row, Col, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

// ⭐ IMPORTANTE: Define la URL base de tu API aquí.
// Esta es la dirección donde el back-end sirve las imágenes.
const API_BASE_URL = 'http://localhost:8081';

const MenuDisplay = ({ menu }) => {
    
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
            <Row xs={1} className="g-3">
                {menu.plates.map((plate, index) => (
                    <Col key={plate.id}>
                        <Card className="h-100 shadow-sm rounded-lg border-0" style={{ backgroundColor: '#2D2D2D', color: '#E0E0E0' }}>
                            <Card.Img
                                variant="top"
                                // ⭐ CORRECCIÓN CLAVE: Concatena la URL base con la URL relativa.
                                // Esto le dice al navegador la ruta completa de la imagen.
                                src={plate.imageUrl ? `${API_BASE_URL}${plate.imageUrl}` : "https://placehold.co/400x300/343a40/ffffff?text=Imagen"}
                                alt={plate.name}
                                style={{
                                    height: '200px', 
                                    objectFit: 'cover',
                                    borderTopLeftRadius: '0.5rem',
                                    borderTopRightRadius: '0.5rem',
                                }}
                            />
                            <Card.Body className="d-flex flex-column">
                                <Card.Title className="h6 fw-bold mb-1">{plate.name}</Card.Title>
                                <Card.Text className="small flex-grow-1" style={{ color: '#FFFFFF' }}>
                                    {plate.description}
                                </Card.Text>
                                <div className="d-flex justify-content-between align-items-center mt-2">
                                    <span className="fw-bold text-warning">${plate.price.toFixed(2)}</span>
                                    {plate.special && (
                                        <span className="badge bg-warning text-dark">Especial</span>
                                    )}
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
