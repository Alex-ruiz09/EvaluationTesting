const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 3000;


app.use(cors());

app.use(express.json());

// Rutas
const itemsRouter = require('./routes/items');
app.use('/items', itemsRouter);

// Exportar app para las pruebas
module.exports = app;
app.use(cors({
  origin: 'http://localhost:3000', // URL del frontend
  credentials: true
}));

// Solo escuchar si no estamos en modo prueba
if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
  });
}