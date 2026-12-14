import Anuncio from "../models/Anuncio.js";

export async function listarAnuncios(req, res, next) {
    try {
        const { estado, municipio, categoria, precioMax } = req.query;
        const filtro = {};

        if (estado) {
            filtro.estado = estado;
        }

        if (municipio) {
            filtro.municipio = municipio;
        }

        if (categoria) {
            filtro.categoria = categoria;
        }

        if (precioMax !== undefined && precioMax !== '') {
            const maxNumerico = Number(precioMax);
            if(Number.isNaN(maxNumerico) || maxNumerico < 0) {
                return res.status(400).json({
                    message: 'precioMax debe ser un número válido mayor o igual  a 0',
                });
            }
            filtro.precio = { $lte: maxNumerico };
        }

        const anuncios = await Anuncio.find(filtro).sort({ createdAt: -1 });
        return res.status(200).json(anuncios);
    } catch (error) {
        return next(error);
    }
}

export async function  obtenerAnuncio(req, res, next) {
    try {
        const anuncio = await Anuncio.findById(req.params.id);

        if (!anuncio) {
            return res.status(404).json({
                message: 'Anuncio no encontrado',
            });
        }

        return res.status(200).json(anuncio);
    } catch (error) {
        return next(error);        
    }
    
}

export async function crearAnuncio(req, res, next) {
    try {
        const { titulo, descripcion, precio, categoria, estado, municipio, contacto } = req.body;

        const anuncio = await Anuncio.create({
            titulo,
            descripcion,
            precio,
            categoria,
            estado,
            municipio,
            contacto,
            creadoPor: req.user._id,
        });

        return res.status(201).json(anuncio);
    } catch (error) {
        return next(error);   
    }
}

export async function actualizarAnuncio(req, res,next) {
    try {
        const camposPermitidos = {};
        const claves = ['titulo', 'descripcion', 'precio', 'categoria', 'estado', 'municipio', 'contacto'];

        for (const clave of claves) {
            if (req.body[clave] !== undefined) {
                camposPermitidos[clave] = req.body[clave];
            }
        }

        const anuncio = await Anuncio.findByIdAndUpdate(req.params.id, camposPermitidos, {
            new: true,
            runValidators: true,
        });

        if (!anuncio) {
            return res.status(404).json({
                message: 'Anuncio no encontrado',
            });
        }

        return res.status(200).json(anuncio);
    } catch (error) {
        return next(error);   
    }
}

export async function  eliminarAnuncio(req, res, next) {
    try {
        const anuncio = await Anuncio.findByIdAndDelete(req.params.id);

        if (!anuncio) {
            return res.status(404).json({
                message: 'Anuncio no encontrado',
            });
        }

        return res.status(200).json({
            message: 'Anuncio elminado correctamente',
            id: anuncio._id,
        });
    } catch (error) {
        return next(error);
    }
}

export default {
    listarAnuncios,
    obtenerAnuncio,
    crearAnuncio,
    actualizarAnuncio,
    eliminarAnuncio,
};