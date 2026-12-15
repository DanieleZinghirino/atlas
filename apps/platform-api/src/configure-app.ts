// "import type" importa solo il tipo: serve a TypeScript per controllare il codice
// e sparisce nel JavaScript finale, perché qui non ci serve il valore.
import type { INestApplication } from '@nestjs/common';

// Funzione esportata. Riceve "app" (parametro) di tipo INestApplication, cioè
// l'oggetto che rappresenta l'applicazione. ": void" = non restituisce nulla.
export function configureApp(app: INestApplication): void {
  // Aggiunge "api/v1" davanti a tutti i percorsi: /health diventa /api/v1/health.
  app.setGlobalPrefix('api/v1');
}