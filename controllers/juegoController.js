// src/controllers/juegoController.js

import Juego from "../models/Juego.js";
import Resena from '../models/Resena.js'; // 🛑 NECESARIO: Importar el modelo de reseña para el promedio

// C---Crear juego
export const crearJuego = async (req, res) => {
  try {
    const portadaURL = req.file ? `/uploads/${req.file.filename}` : null;

    // Leemos directamente de req.body. 
    const titulo = req.body.titulo;
    const descripcion = req.body.descripcion;
    const genero = req.body.genero;

    // *** VERIFICACIÓN EN EL BACKEND ***
    console.log('Backend recibiendo TÍTULO (desde req.body):', titulo);
    // **********************************

    // Comprobación esencial
    if (!titulo || titulo.trim() === '') {
        console.error("¡ERROR DE DATOS! El campo 'titulo' es nulo o vacío después de Multer.");
        return res.status(400).json({ 
             mensaje: "Error de datos", 
             details: "El campo Título es requerido o no fue recibido correctamente.",
             req_body_received: req.body 
        });
    }

    const portadaNombre = req.file ? req.file.filename : null; // guarda solo filename
  const nuevo = new Juego({
    titulo: req.body.titulo,
    genero: req.body.genero,
    portadaURL: portadaNombre, // <-- que coincida el nombre del campo con el frontend
    descripcion: req.body.descripcion,
    nombre: titulo, // <--- Mantenido para compatibilidad
  });
    
    await nuevo.save();
    res.status(201).json(nuevo);
    
  } catch (error) {
    // Agregamos más detalles del error para la depuración
    console.error("Error completo al crear juego:", error);
    res.status(400).json({ 
        mensaje: "Error al crear juego", 
        details: error.message 
    });
  }
};


//R Obtener todos los juegos
export const obtenerJuegos = async (req, res) => {
  try {
    const juegos = await Juego.find();
    res.status(200).json(juegos);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener juegos", error, details: error.message });
  }
};

//R Obtener datos por ID juego
export const obtenerJuegoPorId = async (req, res) => {
  try {
    const juego = await Juego.findById(req.params.id);
    if(!juego){
      return res.status(404).json({ mensaje: "Juego no encontrado" });
    }
    res.status(200).json(juego);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener juego", error, details: error.message });
  }
};

// U Actualizar/Editar juego
export const editarJuego = async (req, res) => {
  try {
    // 🛑 MEJORA: Preparamos los datos a actualizar, incluyendo la nueva portada si existe
    const updateData = { ...req.body };
    if (req.file) {
        updateData.portadaURL = `/uploads/${req.file.filename}`;
    }

    // Si el campo 'nombre' está siendo usado para el título, lo actualizamos también
    if (req.body.titulo) {
        updateData.nombre = req.body.titulo;
    }

    const juegoActualizado = await Juego.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    
    if (!juegoActualizado) {
        return res.status(404).json({ mensaje: "Juego no encontrado" });
    }
    
    res.json(juegoActualizado);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al editar juego", error, details: error.message });
  }
};

export const eliminarJuego = async (req, res) => {
  try {
    const juego = await Juego.findByIdAndDelete(req.params.id);
    if(!juego){
      return res.status(404).json({ mensaje: "Juego no encontrado" });
    }
    res.status(200).json({ mensaje: "Juego eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar juego", error, details: error.message });
  }
};

// 🛑 FUNCIÓN AÑADIDA: Obtener estadísticas para la vista Estadisticas.jsx
export const obtenerEstadisticas = async (req, res) => {
    try {
        // 1. Conteo de Juegos Totales
        const totalJuegos = await Juego.countDocuments();
        
        // 2. Conteo de Juegos Completados (Asumiendo que tienes un campo 'completado: Boolean')
        const completados = await Juego.countDocuments({ completado: true });
        
        // 3. Cálculo de Promedio de Puntuación de Reseñas
        const promedioResenas = await Resena.aggregate([
            {
                $group: {
                    _id: null,
                    // Calcula el promedio de la puntuación (campo 'puntuacion' en el modelo Resena)
                    promedio: { $avg: "$puntuacion" }, 
                }
            }
        ]);
        
        // Formato del promedio (si no hay reseñas, el promedio es 0)
        const promedio = promedioResenas.length > 0 
            ? parseFloat(promedioResenas[0].promedio.toFixed(1)) 
            : 0;

        res.status(200).json({
            totalJuegos: totalJuegos,
            completados: completados,
            promedioResenas: promedio,
        });

    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        res.status(500).json({ mensaje: 'Error al obtener estadísticas', details: error.message });
    }
};