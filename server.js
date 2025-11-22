import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import juegoRoutes from "./routes/juegoRoutes.js";
import resenaRoutes from "./routes/resenaRoutes.js";
import path from "path";
import morgan from 'morgan';

// 🛑 IMPORTACIÓN NECESARIA para manejar rutas absolutas en módulos ES 🛑
import { fileURLToPath } from 'url';

dotenv.config();
const app = express();

// 🛑 CORRECCIÓN: Definir __dirname de forma segura para módulos ES 🛑
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Conexión a la base de datos
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));

// Asegurarse de exponer uploads como estático:
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Rutas
app.use("/api/juegos", juegoRoutes);
app.use("/api/resenas", resenaRoutes);

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Servidor corriendo en el puerto ${PORT}`));