const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Importar rutas
const productosRoutes = require('./routes/productos.routes');

// Inicializar app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Servir archivos estáticos del frontend (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, '../frontend')));

// Servir archivos estáticos de public (favicon, icons)
app.use(express.static(path.join(__dirname, '../../public')));

// Rutas de la API
app.use('/api/productos', productosRoutes);

// Servir index.html para rutas no definidas (SPA behavior)
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api/')) {
    res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
  }
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Error interno del servidor' });
});

const PORT = parseInt(process.env.PORT) || 50000; // Using a high port
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});