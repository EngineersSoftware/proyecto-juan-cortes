import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import eventoRoutes from './routes/eventoRoutes.js';


dotenv.config();
const app = express();

// Middlewares
app.use(express.json());
app.use(express.static('./public'));

// Conexion DB
connectDB();

// Rutas API
app.use('/api/eventos', eventoRoutes);

const PORT = process.env.POR || 3000;
app.listen(PORT, () => {
    console.log(`servicor corriendo en http//localhost:${PORT}`);
})

