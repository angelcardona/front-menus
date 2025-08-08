import React, { useState } from 'react';
import { Card, Button, Form, Alert, Spinner, FloatingLabel } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import MenuDisplay from './MenuDisplay.jsx';
// ⭐ Corrección: Se ha añadido la importación de PhonePreview
import PhonePreview from './PhonePreview.jsx'; 


const AdminMenuEditor = ({ menuData, setMenuData }) => {
    const [newPlate, setNewPlate] = useState({ name: '', description: '', price: '' });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreviewUrl, setImagePreviewUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const API_BASE_URL = 'http://localhost:8081';

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewPlate(prevPlate => ({ ...prevPlate, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreviewUrl(URL.createObjectURL(file));
        }
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        if (!imageFile) {
            setMessage({ type: 'danger', text: 'Por favor, selecciona una imagen para el plato.' });
            setLoading(false);
            return;
        }

        try {
            const formData = new FormData();
            formData.append('file', imageFile);

            const imageUploadResponse = await fetch(`${API_BASE_URL}/images/upload`, {
                method: 'POST',
                body: formData,
            });

            if (!imageUploadResponse.ok) {
                const errorText = await imageUploadResponse.text();
                throw new Error(`Error al subir la imagen: ${errorText}`);
            }
            const imageUrl = await imageUploadResponse.text();

            const plateData = {
                ...newPlate,
                price: parseFloat(newPlate.price),
                imageUrl: imageUrl,
                menuId: 1
            };

            const dishCreationResponse = await fetch(`${API_BASE_URL}/dish`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(plateData),
            });

            if (!dishCreationResponse.ok) {
                const errorData = await dishCreationResponse.json();
                throw new Error(`Error al crear el plato: ${errorData.message || 'Error desconocido'}`);
            }

            const createdDish = await dishCreationResponse.json();
            
            setMessage({ type: 'success', text: `Plato '${createdDish.name}' agregado con éxito!` });
            
            setMenuData(prevMenuData => ({
                ...prevMenuData,
                plates: [...prevMenuData.plates, createdDish],
            }));
            
            setNewPlate({ name: '', description: '', price: '' });
            setImageFile(null);
            setImagePreviewUrl('');
            
        } catch (error) {
            console.error('Error:', error);
            setMessage({ type: 'danger', text: error.message || 'Error desconocido al agregar el plato.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex flex-column flex-md-row align-items-center align-items-md-start w-100" style={{ gap: '20px' }}>
            <div className="w-100 w-md-50 p-4 bg-white rounded-lg shadow me-md-4 mb-4 mb-md-0">
                <Card className="p-4">
                    <Card.Title className="h4 fw-bold mb-3">Editor de Menú</Card.Title>
                    <Card.Text>Añade un nuevo plato a la lista del menú.</Card.Text>
                    {message && <Alert variant={message.type}>{message.text}</Alert>}
                    <Form onSubmit={handleSubmit}>
                        <FloatingLabel controlId="formPlateName" label="Nombre del Plato" className="mb-3">
                            <Form.Control type="text" name="name" placeholder="Ej: Pasta Carbonara" value={newPlate.name} onChange={handleInputChange} required />
                        </FloatingLabel>
                        <FloatingLabel controlId="formDescription" label="Descripción" className="mb-3">
                            <Form.Control as="textarea" name="description" rows={3} placeholder="Una deliciosa pasta con salsa cremosa..." value={newPlate.description} onChange={handleInputChange} style={{ height: '100px' }} required />
                        </FloatingLabel>
                        <FloatingLabel controlId="formPrice" label="Precio" className="mb-3">
                            <Form.Control type="number" name="price" placeholder="15.00" value={newPlate.price} onChange={handleInputChange} step="0.01" min="0" required />
                        </FloatingLabel>
                        <Form.Group controlId="formImage" className="mb-3">
                            <Form.Label>Seleccionar Imagen del Plato</Form.Label>
                            <Form.Control type="file" accept="image/*" onChange={handleImageChange} required />
                            {imagePreviewUrl && (
                                <img src={imagePreviewUrl} alt="Vista previa de la imagen" className="mt-2 rounded" style={{ maxWidth: '100%', height: 'auto' }} />
                            )}
                        </Form.Group>
                        <Button variant="primary" type="submit" className="w-100" disabled={loading}>
                            {loading ? <Spinner animation="border" size="sm" /> : 'Agregar plato'}
                        </Button>
                    </Form>
                </Card>
            </div>
            <div className="d-flex justify-content-center align-items-center w-100 w-md-50">
                <PhonePreview>
                    <MenuDisplay menu={menuData} />
                </PhonePreview>
            </div>
        </div>
    );
};

export default AdminMenuEditor;
