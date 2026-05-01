const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const estudiantesRoutes = require('./routes/estudiantes');
const empresasRoutes = require('./routes/empresas');

app.use('/api/estudiantes', estudiantesRoutes);
app.use('/api/empresas', empresasRoutes);

app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 API Plataforma Networking Bolivia',
    status: 'Server funcionando correctamente'
  });
});

app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📊 Base de datos: ${process.env.DB_NAME}`);
});