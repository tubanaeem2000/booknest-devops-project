const request = require('supertest');
const { app, formatPrice, pool } = require('../src/app');

afterAll(async () => {
  await pool.end();
});

describe('BookNest API', () => {
  test('GET /api/health returns status UP', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('UP');
  });

  test('GET /api/info returns app name and build', async () => {
    const res = await request(app).get('/api/info');
    expect(res.statusCode).toBe(200);
    expect(res.body.app).toBe('BookNest');
    expect(res.body).toHaveProperty('build');
  });

  test('home page is served', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('BookNest');
  });
});

describe('formatPrice', () => {
  test('formats numbers as rupees', () => {
    expect(formatPrice(1500)).toBe('Rs. 1,500');
    expect(formatPrice(999)).toBe('Rs. 999');
  });
});
