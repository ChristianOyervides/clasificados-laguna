import { Router } from "express";
import {
    listarAnuncios,
    obtenerAnuncio,
    crearAnuncio,
    actualizarAnuncio,
    eliminarAnuncio,
} from '../controllers/anunciosController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';

const router = Router();

router.get('/', listarAnuncios);
router.get('/:id', obtenerAnuncio);
router.post('/', authMiddleware, crearAnuncio);
router.put('/:id', authMiddleware, actualizarAnuncio);
router.delete('/:id', authMiddleware, roleMiddleware('admin'), eliminarAnuncio);

export default router;