import React from 'react';
import './FacturaDisplay.css'; // Importamos la hoja de estilos

const FacturaDisplay = ({ orderItems }) => {
    // Si no hay ítems, mostramos un mensaje
    if (!orderItems || orderItems.length === 0) {
        return (
            <div className="factura-container">
                <div className="factura-card no-items">
                    <p>Aún no hay platos en el pedido.</p>
                </div>
            </div>
        );
    }

    // Calcula el total del pedido
    const totalAmount = orderItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <div className="factura-container">
            <div className="factura-card">
                <h5 className="factura-title">Tu Pedido</h5>
                <hr className="factura-divider" />
                <h6 className="factura-subtitle">Detalle de Ítems:</h6>
                <div className="items-list">
                    {orderItems.map((item, index) => (
                        <div key={index} className="item">
                            <span className="item-name">{item.dishName || item.dish_name} x {item.quantity}</span>
                            <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                </div>
                <hr className="factura-divider" />
                <h4 className="factura-total">
                    <span>Total:</span>
                    <span className="total-price">${totalAmount.toFixed(2)}</span>
                </h4>
            </div>
        </div>
    );
};

export default FacturaDisplay;
