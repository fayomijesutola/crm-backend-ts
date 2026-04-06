import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/app';
import { env } from '../src/config/env';

beforeAll(async () => {
  await mongoose.connect(env.mongodbUri);
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Auth Endpoints', () => {
  test('POST /api/auth/register should return 201', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test User',
        email: `test${Date.now()}@test.com`,
        password: '123456'
      });
    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
  });

  test('POST /api/auth/login should return 200', async () => {
    // Crée un utilisateur d'abord
    const email = `login${Date.now()}@test.com`;
    await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Login Test',
        email,
        password: '123456'
      });

    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email,
        password: '123456'
      });
    expect(res.statusCode).toBe(200);
    expect(res.body.data.token).toBeDefined();
  });
});