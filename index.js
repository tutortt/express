// index.js
const express = require('express');
const app = express();
const port = 3000;

// Ruta raíz
app.get('/', (req, res) => {
  res.send('¡Hola, mundo con Express!');
});

// Ruta GET para /saludo
app.get('/saludo', (req, res) => {
  res.send('¡Hola desde la ruta de saludo!');
});

// Ruta GET para /libro
app.get('/libro', (req, res) => {
  res.json(
    {
      titulo: "El Quijote",
      autor: "Miguel de Cervantes",
      año: 1605
    }
  )
});

// Ruta con parámetros (dinámica)
app.get('/usuario/:id', (req, res) => {
  res.send(`Usuario con ID: ${req.params.id}`);
});

// Ruta POST (usa un cliente como Postman para probar)
app.post('/datos', (req, res) => {
  res.send('Datos recibidos vía POST');
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
