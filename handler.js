const express = require('express');
const app = express();
const port = 3000;

// Middleware que registra la hora de la solicitud
app.use((req, res, next) => {
  console.log('Hora de la solicitud:', new Date().toLocaleTimeString());
  next(); // Continúa con el siguiente middleware o handler
});

// Handler que responde a la solicitud GET /
app.get('/', (req, res) => {
  res.send('¡Hola desde el handler!');
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
