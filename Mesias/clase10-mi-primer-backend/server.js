const express = require('express');
const app = express();
const port = 3000;
app.get('/mensaje', (req, res) => {
  res.json({ message: '¡Hola! Este es un mensaje desde el servidor.' });
});
app.get('/practica', (req, res) => {
    res.json({ message: ['Mesias Zambrano Jhon Jairo', 
        'Desarrollo basado en plataformas'] });
});
app.get('/practica2', (req, res) => {
    res.send('Mesias Zambrano Jhon Jairo<br>' + 
        'Desarrollo basado en plataformas');
});
app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
