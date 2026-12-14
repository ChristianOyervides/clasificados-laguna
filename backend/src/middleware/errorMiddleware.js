export function errorMiddleware(err, _req, res, _next) {
    console.error(err);

    // ID de MongoDB con formato inválido
    if (err.name === 'CastError') {
        return res.status(400).json({
            message: 'Identigicador inválido',
        });
    }

    //Erro de validación de esquema en Mongoose
    if (err.name === 'ValidationError') {
        const detalles = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({
            message: 'Error de validación en los datos enviados',
            errors: detalles,
        });
    }

    //Campo único duplicado en MongoDB
    if (err.code === 11000) {
        return res.status(409).json({
            message: 'Ya existe un registro con ese valor único',
        });
    }

    const statusCode = err.statusCode || err.status || 500;
    return res.status(statusCode).json({
        message: err.message || 'Error interno del servidor',
    });
}

export default errorMiddleware;