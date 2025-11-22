import mongoose from "mongoose";

const juegoSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true, trim: true },
    
    // 🛑 CAMPO TEMPORAL AGREGADO POR ERROR DE ÍNDICE (nombre_1) 🛑
    // Esto fuerza a Mongoose a aceptar el valor 'titulo' que le pasamos 
    // desde el controlador, evitando el error 'dup key: { nombre: null }'.
    nombre: { type: String, trim: true }, 
    // -------------------------------------------------------------
    
    descripcion: { type: String, required: true },
    genero: { type: String, required: true },
    portadaURL: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Juego", juegoSchema);