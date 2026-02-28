import { Router } from "express";
import { obtenerEventos, crearEvento, registrarAsistente, eliminarEvento } from "../controllers/eventoController";

const router = Router();

router.get('/', obtenerEventos);
router.post('/', crearEvento);
router.patch('/:id/registro', registrarAsistente);
router.delete('/:id', eliminarEvento);

export default router;