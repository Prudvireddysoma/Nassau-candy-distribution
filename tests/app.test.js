const request = require('supertest');
const app = require('../src/app');

describe('Nassau Candy API', () => {
  test('GET /api should return metadata', async () => {
    const res = await request(app).get('/api');

    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({
      app: 'Nassau Candy API',
      version: '0.1.0'
    });
    expect(typeof res.body.uptime).toBe('number');
  });

  test('GET /api/health should return ok status', async () => {
    const res = await request(app).get('/api/health');

    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({
      status: 'ok'
    });
    expect(typeof res.body.uptime).toBe('number');
    expect(typeof res.body.timestamp).toBe('string');
  });

  test('GET /api/candies should return candy data', async () => {
    const res = await request(app).get('/api/candies');

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('candies');
    expect(res.body.candies).toBeInstanceOf(Array);
    expect(res.body).toMatchObject({ count: res.body.candies.length });
  });
});
