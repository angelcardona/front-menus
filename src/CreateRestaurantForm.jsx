import React, { useState } from 'react';
import { Utensils } from 'lucide-react';
import './CreateRestaurantForm.css'; // Asegúrate de que este archivo CSS existe

/**
 * @description A form for the restaurant owner to register and set up their initial profile.
 */
const CreateRestaurantForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    cuisineType: '',
    opningHours: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    setIsSuccess(false);

    try {
      // La URL se ajusta al @RequestMapping("restaurant") de tu controlador.
      const response = await fetch('http://localhost:8080/restaurant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage('¡Restaurante registrado con éxito!');
        setIsSuccess(true);
        // Reiniciar el formulario
        setFormData({
          name: '',
          address: '',
          cuisineType: '',
          opningHours: '',
        });
      } else {
        const errorData = await response.json();
        setMessage(`Error al registrar el restaurante: ${errorData.message || response.statusText}`);
        setIsSuccess(false);
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Error de conexión. Inténtalo de nuevo más tarde.');
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <div className="icon-wrapper">
          <Utensils className="icon" />
        </div>
        <h2 className="form-title">Crear Restaurante</h2>
        <p className="form-subtitle">
          Completa el siguiente formulario para registrar tu restaurante.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="form-body">
        <div className="form-grid">
          <div>
            <label htmlFor="name" className="input-label">
              Nombre del Restaurante
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input-field"
              placeholder="Ej: El Sabor del Chef"
              required
            />
          </div>
          <div>
            <label htmlFor="address" className="input-label">
              Dirección
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="input-field"
              placeholder="Ej: Calle Falsa 123"
              required
            />
          </div>
        </div>
        <div className="form-grid">
          <div>
            <label htmlFor="cuisineType" className="input-label">
              Tipo de Cocina
            </label>
            <input
              type="text"
              id="cuisineType"
              name="cuisineType"
              value={formData.cuisineType}
              onChange={handleChange}
              className="input-field"
              placeholder="Ej: Italiana, Mexicana, Fusión"
              required
            />
          </div>
          <div>
            <label htmlFor="opningHours" className="input-label">
              Horario de Apertura
            </label>
            <input
              type="text"
              id="opningHours"
              name="opningHours"
              value={formData.opningHours}
              onChange={handleChange}
              className="input-field"
              placeholder="Ej: Lunes - Viernes 9:00 - 22:00"
              required
            />
          </div>
        </div>
        <button
          type="submit"
          className="submit-button"
          disabled={isLoading}
        >
          {isLoading ? 'Registrando...' : 'Registrar Restaurante'}
        </button>
        {/* Renderiza el mensaje de estado */}
        {message && (
          <div className={`status-message ${isSuccess ? 'success' : 'error'}`}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
};

export default CreateRestaurantForm;
