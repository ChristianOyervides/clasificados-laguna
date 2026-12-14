import jwt from 'jsonwebtoken';
import Usuario from '../models/Usuario.js';

export async function authMiddleware(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Token de autenticacion requerido (Bearer <token>)',
            });
        }
        const token = authHeader.split(' ')[1];
        const secret = process.env.JWT_SECRET;

        if(!secret) {
            return res.status(500).json({
                message: 'JWT_SECRET no esta configurado en el servidor',
            });
        }

        const payload = jwt.verify(token, secret);
        const usuario = await Usuario.findById(payload.id).select('-password');

        if (!usuario) {
            return res.status(401).json({
                message: 'Usuario asociado al token no encontrado',
            });
        }

        req.user = usuario;
        return next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({message: 'El token ha expirado'});
        }
        return res.status(401).json({ message: 'Token invalido' });
    }
}

export default authMiddleware;