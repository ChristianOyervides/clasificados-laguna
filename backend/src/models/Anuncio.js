import mongoose from "mongoose";

export const ESTADOS_VALIDOS = ['disponible', 'reservado', 'vendido'];
export const MUNICIPIOS_VALIDOS = ['Torreón', 'Gómez Palacio', 'Lerdo', 'Matamoros'];

const anuncioSchema = new mongoose.Schema(
    {
        titulo: {
            type: String,
            require: [true, 'Escribir título'],
            trim: true,
        },
        descripcion: {
            type: String,
            required: [true, 'Escribir descripcion'],
            trim: true,
        },
        precio: {
            type: Number,
            required: [true, 'Escribir precio'],
            min: [0, 'El precio no puede ser negativo'],
        },
        categoria: {
            type: String,
            required: [true, 'Estado categoría'],
            trim: true,
        },
        estado: {
            type: String,
            required: [true, 'Escribir estado'],
            enum: {
                values: ESTADOS_VALIDOS,
                message: 'Estado no válido',
            },
            default: 'disponible',
        },
        municipio: {
            type: String,
            required: [true, 'Escribir municipio'],
            enum: {
                values: MUNICIPIOS_VALIDOS,
                message: 'Municipio no válido',
            },
        },
        contacto: {
            type: String,
            required: [true, 'Contacto obligatorio'],
            trim: true,
        },
        creadoPor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Usuario',
            required: [true],
        },
    },
    {
        timestamps: true,
    }
);

const Anuncio = mongoose.model('Anuncio', anuncioSchema);

export default Anuncio;