import Resena from "../models/Resena.js";
// Si usas .populate('juego'), debes asegurarte de que tu modelo Resena
// hace referencia a tu modelo Juego (usualmente a través de mongoose.Schema.Types.ObjectId)

// C---Crear reseña
export const crearResena = async (req, res) => {
  try {
    const nuevaResena = new Resena(req.body);
    await nuevaResena.save();
    res.status(201).json(nuevaResena);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al crear resena", error, details: error.message });
  }
};

//R Obtener todos las reseñas
export const obtenerResenas = async (req, res) => {
  try {
    // 🛑 CORRECCIÓN: Si no se pasa juegoId en la query, trae todas las reseñas
    const filtro = req.query.juegoId ? { juego: req.query.juegoId } : {};
    
    // 🛑 MEJORA: Popular el juego con campos útiles (titulo y portadaURL) para el frontend.
    const resenas = await Resena.find(filtro).populate("juego", "titulo portadaURL"); 
    res.status(200).json(resenas);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener resenas", error, details: error.message });
  }
};

//R Obtener resena por ID (de la Reseña)
export const obtenerResenaPorId = async (req, res) => {
  try {
    // 🛑 MEJORA: Popular el juego con campos útiles (titulo y portadaURL)
    const resena = await Resena.findById(req.params.id).populate("juego", "titulo portadaURL"); 
    if(!resena){
      return res.status(404).json({ mensaje: "Resena no encontrada" });
    }
    res.status(200).json(resena);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener resena", error, details: error.message });
  }
};

// U Actualizar/Editar resena
export const editarResena = async (req, res) => {
  try {
    const resenaActualizada = await Resena.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    
    if (!resenaActualizada) {
        return res.status(404).json({ mensaje: "Resena no encontrada para actualizar" });
    }
    
    res.json(resenaActualizada);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al editar resena", error, details: error.message });
  }
};

// D --- Eliminar reseña
export const eliminarResena = async (req, res) => {
  try {
    const resena = await Resena.findByIdAndDelete(req.params.id);
    if (!resena) {
      return res.status(404).json({ mensaje: "Reseña no encontrada" });
    }
    res.status(200).json({ mensaje: "Reseña eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar reseña", error, details: error.message });
  }
};

// 🛑 FUNCIÓN AÑADIDA: Obtener reseñas por ID del juego 🛑
export const obtenerResenasPorJuego = async (req, res) => {
    try {
        const { juegoId } = req.params; // Obtener el ID del juego de la URL
        
        // Buscar reseñas donde el campo 'juego' coincida con el ID
        // 🛑 MEJORA: Popular el juego para mostrar el título en el detalle
        const resenas = await Resena.find({ juego: juegoId }).populate("juego", "titulo portadaURL"); 

        res.status(200).json(resenas);
    } catch (error) {
        console.error("Error al obtener reseñas por juego:", error);
        res.status(500).json({ mensaje: "Error al obtener reseñas por juego", details: error.message });
    }
};