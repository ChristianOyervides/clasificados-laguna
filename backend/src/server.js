import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/clasificados_laguna';

async function iniciarServidor() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB conectado en ' + MONGODB_URI);
    app.listen(PORT, () => {
      console.log('Servidor escuchando en http://localhost:' + PORT);
    });
  } catch (error) {
    console.error('Error al conectar con MongoDB o iniciar el servidor', error.message);
    process.exit(1);
  }
}

iniciarServidor();
