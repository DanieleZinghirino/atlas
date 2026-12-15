import type { INestApplication } from '@nestjs/common';  // solo il tipo
import { Test } from '@nestjs/testing';                  // utilità di NestJS per costruire app di prova
import request from 'supertest';                         // libreria che invia richieste HTTP alle app
// Funzioni di Vitest: 'describe' raggruppa, 'it' definisce un test, 'expect' verifica,
// beforeAll/afterAll sono azioni da eseguire prima e dopo tutti i test.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
// Il "../" sale di una cartella: da test/ a apps/platform-api/, poi entra in src/.
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';

// Gruppo di test chiamato "Health". La funzione freccia contiene tutto il gruppo.
describe('Health', () => {
  // Dichiara la variabile fuori dalle funzioni, così beforeAll e i test la condividono.
  // "let" perché le verrà assegnato un valore più tardi.
  let app: INestApplication;

  // Eseguito una volta prima dei test. "async" permette di usare "await" dentro.
  beforeAll(async () => {
    // Costruisce un modulo di prova che importa il vero AppModule; compile() lo prepara.
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    // Crea l'applicazione da quel modulo.
    app = moduleRef.createNestApplication();
    // Applica la stessa configurazione dell'app vera (il prefisso api/v1).
    configureApp(app);
    // Inizializza l'app (registra i percorsi) senza metterla in ascolto su una porta.
    await app.init();
  });

  // Eseguito una volta dopo i test: chiude l'applicazione e libera le risorse.
  afterAll(async () => {
    await app.close();
  });

  // Un singolo test, con una descrizione leggibile.
  it('GET /api/v1/health returns ok', async () => {
    // Invia una richiesta GET all'app e aspetta la risposta.
    const res = await request(app.getHttpServer()).get('/api/v1/health');
    // Verifica che lo status HTTP sia esattamente 200. toBe confronta valori semplici.
    expect(res.status).toBe(200);
    // Verifica che il corpo sia un oggetto uguale a quello atteso. toEqual confronta il contenuto.
    expect(res.body).toEqual({ status: 'ok' });
  });
});