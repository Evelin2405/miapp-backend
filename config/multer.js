import multer from "multer";
import path from "path";

// 🛑 CLAVE: Definir la ruta absoluta de la carpeta 'uploads'
// path.resolve() asegura que la ruta se resuelve desde la raíz del proyecto.
const UPLOAD_DIR = path.resolve("uploads");

// Storage (dónde guardar y cómo nombrar las imágenes)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // 🛑 CORRECCIÓN: Usar la ruta absoluta para el destino
    cb(null, UPLOAD_DIR); 
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    // Generamos un nombre único con timestamp
    const name = Date.now() + ext;
    cb(null, name);
  },
});

// Validar que sea imagen
const fileFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Formato de imagen no permitido"), false);
  }
};

// Exportamos la instancia de multer con las configuraciones
export const upload = multer({ 
    storage, 
    fileFilter,
    // Opcional: Limitar el tamaño del archivo a 5MB
    limits: { fileSize: 5 * 1024 * 1024 }
});

// 🛑 AVISO: El nombre de la exportación en tu archivo original era 'upload',
// pero al usar 'export const upload' se exporta como un objeto con esa clave.
// Si tu ruta importa como: import upload from '../config/multer.js';
// DEBERÍAS cambiar esta línea a: export default upload;
// Por seguridad, mantengo 'export const upload', pero revisa cómo lo importas en tus rutas.