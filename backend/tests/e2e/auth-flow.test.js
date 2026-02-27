import request from 'supertest';
import app from '../../src/app.js';

describe('E2E auth flow skeleton', () => {
  it('provides csrf token endpoint required before auth writes', async () => {
    const res = await request(app).get('/csrf-token');
    expect(res.statusCode).toBe(200);
    expect(res.body.csrfToken).toBeDefined();
  });

  it.todo('register + login + profile with seeded Postgres test database');
});
