import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

// Componente para mostrar la interfaz de facturación
const FacturaDisplay = ({ orderItems, onGenerateInvoice, loading, statusMessage }) => {
  // ⭐ Ahora usamos un estado que es un objeto con un mensaje para el toast
  const [toast, setToast] = useState(null);

  useEffect(() => {
    // ⭐ Si hay un nuevo mensaje de estado, lo usamos para mostrar el toast
    if (statusMessage) {
      // Usamos una nueva instancia del objeto para asegurar que el useEffect se dispare
      setToast({ message: statusMessage, id: Date.now() });
    }
  }, [statusMessage]);

  useEffect(() => {
    // Este useEffect se dispara cuando el `toast` cambia (es decir, cuando se genera una nueva factura)
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const calculateTotal = () => {
    return orderItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  return (
    <div className="p-4 text-black bg-white rounded-lg shadow-md mx-auto my-8 max-w-2xl">
      <h2 className="text-2xl font-bold mb-4">Facturas</h2>
      <div className="mb-4">
        {orderItems.length > 0 ? (
          <div>
            <h3 className="text-xl font-semibold mb-2">Resumen del Pedido</h3>
            <ul className="list-group">
              {orderItems.map((item, index) => (
                <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <span className="font-medium">{item.dishName}</span>
                    <span className="text-muted ml-2">x{item.quantity}</span>
                  </div>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="d-flex justify-content-between align-items-center font-bold mt-3 p-2 bg-light rounded">
              <span>Total</span>
              <span>${calculateTotal()}</span>
            </div>
            <button
              className="btn btn-success mt-4 w-100"
              onClick={onGenerateInvoice}
              disabled={loading}
            >
              {loading ? 'Generando...' : 'Generar Factura'}
            </button>
          </div>
        ) : (
          <div className="alert alert-info text-center rounded-lg shadow-md">
            Aún no hay platos en el pedido.
          </div>
        )}
      </div>
      
      {/* ⭐ El toast se muestra si el estado `toast` no es nulo */}
      {toast && (
        <div className="fixed top-4 right-4 p-4 rounded-xl shadow-lg bg-green-500 text-white z-50 transform transition-transform duration-500 ease-in-out scale-100 opacity-100">
          <div className="d-flex align-items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacturaDisplay;
