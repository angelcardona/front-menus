import React from 'react';

/**
 * @description Componente esqueleto para el marco de un teléfono móvil.
 * Ahora incluye un área de contenido con desplazamiento.
 */
const PhonePreview = ({ children }) => {
    // Estilo del marco del teléfono para dar la sensación de dispositivo.
    const phoneFrameStyle = {
        width: '375px',
        height: '812px',
        border: '10px solid #343a40',
        borderRadius: '40px',
        boxShadow: '0 0 20px rgba(0, 0, 0, 0.5)',
        position: 'relative',
        overflow: 'hidden', // Oculta el scrollbar del marco
        backgroundColor: '#000000',
        display: 'flex',
        flexDirection: 'column'
    };

    // Estilo para el área de contenido, que ahora puede desplazarse verticalmente.
    const contentAreaStyle = {
        flexGrow: '1',
        overflowY: 'auto', // Habilita el desplazamiento vertical
        backgroundColor: '#343a40',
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