const request = require('supertest');
const app = require('../server'); // Asegúrate de exportar app en server.js

describe('API de Items', () => {
  it('debería obtener la lista de items', async () => {
    const res = await request(app)
      .get('/items')
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('debería crear un nuevo item', async () => {
    const res = await request(app)
      .post('/items')
      .send({ name: 'Item 1', description: 'Descripción del item 1' })
      .expect(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe('Item 1');
  });

  it('debería actualizar un item existente', async () => {
    // Primero creamos un item
    const newItem = await request(app)
      .post('/items')
      .send({ name: 'Item para actualizar' });

    const res = await request(app)
      .put(`/items/${newItem.body.id}`)
      .send({ name: 'Item actualizado' })
      .expect(200);
    expect(res.body.name).toBe('Item actualizado');
  });

  it('debería eliminar un item', async () => {
    // Primero creamos un item
    const newItem = await request(app)
      .post('/items')
      .send({ name: 'Item para eliminar' });

    await request(app)
      .delete(`/items/${newItem.body.id}`)
      .expect(204);
  });
});