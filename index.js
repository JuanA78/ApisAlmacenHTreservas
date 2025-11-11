require('dotenv').config(); // Cargar variables .env
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

// Importar rutas
const reservasRoutes = require('./routes/reservas');
const rutasRoutes = require('./routes/Ruta');
const vehiculosRoutes = require('./routes/Vehiculo');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

// 🔍 Mostrar el valor del URI para depuración
console.log("🧩 Valor exacto de MONGODB_URI:", MONGODB_URI);

// 🧠 CORS — permitir cualquier origen
app.use(cors({
  origin: '*', // permite cualquier dominio (puedes restringirlo luego)
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware para parsear JSON
app.use(bodyParser.json());

// 🧩 Conexión a MongoDB
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB conectado'))
.catch(err => console.error('❌ Error MongoDB:', err));

// 🚏 Rutas de la API
app.use('/api/reservas', reservasRoutes);
app.use('/api/rutas', rutasRoutes);
app.use('/api/vehiculos', vehiculosRoutes);

// 🚀 Servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
