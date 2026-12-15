import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

// Costruisce l'app di prova. Se riceve un "finto" PrismaService, lo usa al
// posto di quello vero: overrideProvider sostituisce un provider nel test.
async function createApp(fakePrisma?: unknown): Promise<INestApplication> {
  let builder = Test.createTestingModule({ imports: [AppModule] });
  if (fakePrisma) {
    builder = builder.overrideProvider(PrismaService).useValue(fakePrisma);
  }
  const moduleRef = await builder.compile();
  const app = moduleRef.createNestApplication();
  configureApp(app);
  await app.init();
  return app;
}

describe('Health', () => {
  let app: INestApplication;

  // Dopo ogni test chiude l'app (se è stata creata).
  afterEach(async () => {
    await app?.close();
  });

  it('GET /api/v1/health returns ok when the database answers', async () => {
    app = await createApp(); // usa il database vero: Docker deve essere acceso
    const res = await request(app.getHttpServer()).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', database: 'up' });
  });

  it('GET /api/v1/health returns 503 when the database fails', async () => {
    // vi.fn() crea una funzione finta; mockRejectedValue la fa fallire.
    const fakePrisma = {
      $queryRaw: vi.fn().mockRejectedValue(new Error('db down')),
    };
    app = await createApp(fakePrisma);
    const res = await request(app.getHttpServer()).get('/api/v1/health');
    expect(res.status).toBe(503);
    expect(res.body).toMatchObject({ database: 'down' });
  });
});
