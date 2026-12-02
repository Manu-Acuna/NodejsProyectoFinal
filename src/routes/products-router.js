import {Router} from 'express';
import {obtenerProductos, obtenerProductoPorId, crearProducto, eliminarProducto, actualizarProducto} from '../controller/products-controller.js';
import {authenticateToken} from "../middlewares/auth-middleware.js";

const router = Router();

router.get("/", obtenerProductos);

router.get("/:id", obtenerProductoPorId);

router.post("/", authenticateToken, crearProducto);

router.delete("/:id", authenticateToken, eliminarProducto);

router.put("/:id", authenticateToken, actualizarProducto);



export default router;