import {Router} from 'express';
import {getCategorias} from '../controller/categorias-controller.js';

const router = Router();

router.get("/", getCategorias);

export default router;