import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const usuarioSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            require: [true, 'Escribir nombre'],
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'Escribir correo'],
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, 'Constraseña obligatoria'],
            minlenght: [6, 'La contraseña debe tener al menos 6 caracteres'],
        },
        role: {
            type: String,
            enum: {
                values: ['user', 'admin'],
                message: 'El rol debe ser user o admin',
            },
            default: 'user',
        },
    },
    {
        timestamps: true,
    }
);

usuarioSchema.pre('save', async function () {
    if (!this.isModified('password')){
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

usuarioSchema.methods.compararPassword = async function (passwordIngresado) {
    return bcrypt.compare(passwordIngresado, this.password);
};

const Usuario = mongoose.model('Usuario', usuarioSchema);

export default Usuario;