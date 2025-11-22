import express from "express";
import {
  crearResena,
  obtenerResenas,
  obtenerResenaPorId,
  editarResena,
  eliminarResena,
  obtenerResenasPorJuego, 
} from "../controllers/resenaController.js";

const router = express.Router();

router.post("/", crearResena);
router.get("/", obtenerResenas);

// Ruta para obtener reseñas por el ID del juego
router.get("/juego/:juegoId", obtenerResenasPorJuego); 

router.get("/:id", obtenerResenaPorId);
router.put("/:id", editarResena);
router.delete("/:id", eliminarResena);

export default router;