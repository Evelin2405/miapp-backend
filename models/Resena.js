import mongoose from "mongoose";
const { Schema } = mongoose;

const resenaSchema = new mongoose.Schema(
  //relaciona la reseña con un juego expecifico
  {
    juego: { type: Schema.Types.ObjectId, ref: "Juego", required: true },
    //ref referencia al modelo juego
    puntuacion: { type: Number, required: true, min: 1, max: 5 },
    //Para puntuacion con estrellas
    texto: { type: String, required: true },
    //para escribir detalles de la reseña
    autor: { type: String, default: "Usuario GameTRacker" },
  },
  { timestamps: true }
);

export default mongoose.model("Resena", resenaSchema);
