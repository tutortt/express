const express = require('express');
const app = express();

// Middleware para autenticar usuario 
app.use((req, res, next) => {
  if (req.query.token === 'secreto123') {
    next(); // Token correcto, continúo al handler
  } else {
    res.status(401).send('No autorizado - token inválido');
  }
});

// Handler final que responde sólo si middleware autorizó
app.get('/datos', (req, res) => {
  res.send('Aquí están tus datos secretos');
});

app.listen(3000, () => console.log('Servidor escuchando en puerto 3000'));