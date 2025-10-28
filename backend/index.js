const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // 👈 habilita CORS para todas las rutas

const PORT = 3000;

app.get('/api', (req, res) => {
  res.json({ message: 'Hola desde el backend con Docker!' });
});

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
