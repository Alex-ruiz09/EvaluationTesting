const express = require('express');
const router = express.Router();

// Simulamos una base de datos en memoria
let items = [];
let currentId = 1;

// GET /items
router.get('/', (req, res) => {
  res.status(200).json(items);
});

// POST /items
router.post('/', (req, res) => {
  const { name, description } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'El nombre es requerido' });
  }
  const newItem = {
    id: currentId++,
    name,
    description: description || ''
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT /items/:id
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, description } = req.body;
  const item = items.find(item => item.id === id);
  if (!item) {
    return res.status(404).json({ error: 'Item no encontrado' });
  }
  if (name) item.name = name;
  if (description) item.description = description;
  res.status(200).json(item);
});

// DELETE /items/:id
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(item => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Item no encontrado' });
  }
  items.splice(index, 1);
  res.status(204).send();
});

module.exports = router;