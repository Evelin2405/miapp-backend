import express from "express";
import {
  crearJuego,
  obtenerJuegos,
  obtenerJuegoPorId,
  editarJuego,
  eliminarJuego,
  obtenerEstadisticas, // 🛑 NECESARIO: Importar la nueva función de estadísticas
} from "../controllers/juegoController.js";

const router = express.Router();
import { upload } from "../config/multer.js";

// 🛑 SOLUCIÓN CRÍTICA: Cambiamos a .fields() para forzar el procesamiento
// de todos los campos, asegurando que el 'titulo' llegue al req.body.
router.post(
    "/", 
    upload.fields([
        { name: 'portada', maxCount: 1 }, // El archivo de la portada
        { name: 'titulo' },               // El campo de texto 'titulo'
        { name: 'descripcion' },          // El campo de texto 'descripcion'
        { name: 'genero' }                // El campo de texto 'genero'
    ]), 
    crearJuego
);

router.get("/", obtenerJuegos);

// 🛑 RUTA AÑADIDA: Ruta para obtener las estadísticas
// Debe ir ANTES de la ruta paramétrica /:id para evitar conflictos.
router.get("/stats", obtenerEstadisticas); 

router.get("/:id", obtenerJuegoPorId);

// 🛑 MEJORA: Actualizar juego también debe poder recibir el archivo de portada.
router.put(
    "/:id", 
    upload.fields([
        { name: 'portada', maxCount: 1 },
        { name: 'titulo' },
        { name: 'descripcion' },
        { name: 'genero' }
    ]), 
    editarJuego
);

router.delete("/:id", eliminarJuego);

export default router;