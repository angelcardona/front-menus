import React from 'react';

/**
 * @description Componente esqueleto para el marco de un teléfono móvil.
 * Sirve como contenedor para la vista previa del menú.
 */
const PhonePreview = ({ children }) => {
    // Estilo del marco del teléfono para dar la sensación de dispositivo.
    const phoneFrameStyle = {
        // Aumentado el ancho y la altura para hacer el teléfono un poco más grande
        width: '400px',
        height: '860px',
        border: '10px solid #555',
        borderRadius: '40px',
        boxShadow: '0 0 20px rgba(0, 0, 0, 0.5)',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#333333',
        display: 'flex',
        flexDirection: 'column'
    };

    // Estilo para el área de contenido, que ahora puede desplazarse verticalmente.
    const contentAreaStyle = {
        flexGrow: '1',
        overflowY: 'auto', // Habilita el desplazamiento vertical
        backgroundColor: '#1E1E1E', // Color de fondo oscuro para el menú
        padding: '0'
    };

    return (
        <div style={phoneFrameStyle}>
            {/* El contenido se envuelve en un div con overflow-y: auto */}
            <div style={contentAreaStyle}>
                {children}
            </div>
        </div>
    );
};

export default PhonePreview;