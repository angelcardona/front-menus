const AdminMenuEditor = ({ onMenuChange }) => {
    return (
        <div className="w-100 w-md-50 p-4 bg-white rounded-lg shadow me-md-4 mb-4 mb-md-0">
            <h2 className="h4 fw-bold mb-3">Edición de Menú</h2>
            <Alert variant="info">
                Por ahora, el editor está deshabilitado. Verás dos platos de prueba en la vista del teléfono.
            </Alert>
            <p className="text-muted">La funcionalidad para agregar, editar y eliminar platos se implementará en el siguiente paso.</p>
        </div>
    );
};