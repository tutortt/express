const express = require('express');
const app = express();

// 200 OK - Respuesta exitosa
app.get('/ok', (req, res) => {
  res.status(200).send('200 OK - Todo salió bien');
});

// 201 Created - Recurso creado
app.post('/created', (req, res) => {
  res.status(201).send('201 Created - Recurso creado');
});

// 301 Moved Permanently - Redirección
app.get('/redirect', (req, res) => {
  res.redirect(301, 'https://talentotechvalle.co/');
});

// 400 Bad Request - Solicitud inválida
app.get('/bad-request', (req, res) => {
  res.status(400).send('400 Bad Request - Petición inválida');
});

// 401 Unauthorized - No autorizado
app.get('/unauthorized', (req, res) => {
  res.status(401).send('401 Unauthorized - No autorizado');
});

// 404 Not Found - No encontrado
app.get('/not-found', (req, res) => {
  res.status(404).send('404 Not Found - Recurso no encontrado');
});

// 500 Internal Server Error - Error interno
app.get('/server-error', (req, res) => {
  res.status(500).send('500 Internal Server Error - Error del servidor');
});

app.listen(3000, () => {
  console.log('Servidor escuchando en el puerto 3000');
});