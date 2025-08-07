const PhonePreview = ({ children }) => {
    const phoneFrameStyle = {
        width: '375px',
        height: '812px',
        border: '10px solid #343a40',
        borderRadius: '40px',
        boxShadow: '0 0 20px rgba(0, 0, 0, 0.5)',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#000000',
        display: 'flex',
        flexDirection: 'column'
    };

    return (
        <div style={phoneFrameStyle}>
            {children}
        </div>
    );
};

// Mock data para simular la respuesta de la API
const mockMenuData = {
    id: 1,
    name: "Menú Simple",
    description: "Una breve lista de platos",
    plates: [
        {
            id: 1,
            name: "Plato de Prueba 1",
            description: "Descripción simple del primer plato.",
            price: 10.00,
            imageUrl: "",
            special: false
        },
        {
            id: 2,
            name: "Plato de Prueba 2",
            description: "Descripción simple del segundo plato.",
            price: 15.00,
            imageUrl: "",
            special: false
        },
    ]
};
export default PhonePreview;