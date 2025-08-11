// Archivo: src/components/Facturas.jsx
import React from 'react';
import { Card, Button, Spinner, ListGroup, Badge } from 'react-bootstrap';

const Facturas = ({ orderItems, onGenerateInvoice, loading, invoiceData }) => {
    // Si ya tenemos datos de la factura, la mostramos
    if (invoiceData) {
        const totalAmount = invoiceData.totalAmount || 0;
        
        return (
            <div className="d-flex justify-content-center p-4">
                <Card className="shadow-sm rounded-lg border-0 bg-white" style={{ width: '100%', maxWidth: '600px' }}>
                    <Card.Header className="fw-bold h5 text-center">Factura #{invoiceData.id}</Card.Header>
                    <Card.Body>
                        <div className="d-flex justify-content-between">
                            <strong>Fecha:</strong>
                            <span>{new Date(invoiceData.createAt).toLocaleDateString()}</span>
                        </div>
                        <hr />
                        <ListGroup variant="flush">
                            {invoiceData.items && invoiceData.items.map((item, index) => (
                                 <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
                                     <span>{item}</span>
                                 </ListGroup.Item>
                            ))}
                        </ListGroup>
                        <hr />
                        <div className="d-flex justify-content-between mt-2">
                            <strong>Total:</strong>
                            <span className="h5 fw-bold text-success">${totalAmount.toFixed(2)}</span>
                        </div>
                    </Card.Body>
                </Card>
            </div>
        );
    }
    
    // Si no hay ítems en el carrito, mostramos un mensaje
    if (orderItems.length === 0) {
        return (
            <div className="d-flex justify-content-center p-4">
                <Card className="text-center p-4 bg-white" style={{ width: '100%', maxWidth: '600px' }}>
                    <Card.Title>Carrito de Compras</Card.Title>
                    <Card.Text className="text-muted">No hay platos en la orden.</Card.Text>
                </Card>
            </div>
        );
    }

    // Calculamos el total de la orden
    const total = orderItems.reduce((acc, item) => acc + (item.plate.price * item.quantity), 0);

    // Mostramos el carrito
    return (
        <div className="d-flex justify-content-center p-4">
            <Card className="shadow-sm rounded-lg border-0 bg-white" style={{ width: '100%', maxWidth: '600px' }}>
                <Card.Header className="fw-bold h5 text-center">Resumen de la Orden</Card.Header>
                <Card.Body>
                    <ListGroup variant="flush">
                        {orderItems.map((item, index) => (
                            <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
                                <span>{item.plate.name}</span>
                                <div>
                                    <Badge bg="secondary" className="me-2">{item.quantity}</Badge>
                                    <span className="fw-bold">${(item.plate.price * item.quantity).toFixed(2)}</span>
                                </div>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                    <hr />
                    <div className="d-flex justify-content-between mt-2">
                        <strong>Total:</strong>
                        <span className="h5 fw-bold text-success">${total.toFixed(2)}</span>
                    </div>
                    <div className="d-grid gap-2 mt-3">
                        <Button 
                            variant="success" 
                            onClick={onGenerateInvoice} 
                            disabled={loading}
                        >
                            {loading ? <Spinner animation="border" size="sm" /> : 'Generar Factura'}
                        </Button>
                    </div>
                </Card.Body>
            </Card>
        </div>
    );
};
export default Facturas;
