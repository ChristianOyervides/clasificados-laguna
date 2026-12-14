import jwt from 'jsonwebtoken';
import Usuario from '../models/Usuario.js';

function firmarToken(usuarioId) {
    const secret = process.env.JWT_SECRET;
    const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

    if (!secret) {
        const error = new Error('JWT_SECRET no está configurado en el servidor');
        error.statusCode = 500;
        throw error;
    }

    return jwt.sign({ id: usuarioId}, secret, { expiresIn });
}

export async function register(req, res, next) {
    try {
        const { nombre, email, password } = req.body;

        if (!nombre || !email || !password) {
            return res.status(400).json({
                message: 'Nombre, correo y contraseña obligatorios',
            });
        }

        const  emailNormalizado = email.toLowerCase().trim();
        const existente = await Usuario.findOne({ email: emailNormalizado });

        if (existente) {
            return res.status(409).json({
                message: 'El correo ya está registrado',
            });
        }

        const usuario = await Usuario.create({
            nombre: nombre.trim(),
            email: emailNormalizado,
            password,
            role: 'user',
        });

        const token = firmarToken(usuario._id);

        return res.status(201).json({
            token,
            user: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                role: usuario.role,
            },
        });
    } catch (error) {
        return next(error);
    } 
}

export async function login(req, res, next) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Correo y constraseña obligatorio',
            });
        }

        const emailNormalizado = email.toLowerCase().trim();
        const usuario = await Usuario.findOne({ email: emailNormalizado });

        if(!usuario) {
            return res.status(401).json({
                message: 'Credenciales invalidas',
            });
        }

        const passwordValido = await usuario.compararPassword(password);

        if (!passwordValido) {
            return res.status(401).json({
                message: 'Credenciales inválidas',
            });
        }

        const token = firmarToken(usuario._id);

        return res.status(200).json({
            token,
            user: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                role: usuario.role,
            },
        });
    } catch (error) {
        return next(error);
    }
}

export default { register, login};