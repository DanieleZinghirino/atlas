import { NestFactory } from '@nestjs/core';        // la "fabbrica" che costruisce l'applicazione
import { AppModule } from './app.module.js';       // il modulo radice
import { configureApp } from './configure-app.js'; // la nostra funzione di configurazione

// Crea l'applicazione a partire dal modulo radice. "await" aspetta che sia pronta.
// Il risultato viene salvato nella costante "app".
const app = await NestFactory.create(AppModule);
// Applica il prefisso api/v1.
configureApp(app);
// Mette l'applicazione in ascolto. process.env.PORT legge la variabile d'ambiente PORT;
// "??" significa "se non esiste usa il valore a destra", quindi la porta 3000.
// '127.0.0.1' limita l'ascolto al tuo PC: nessun altro dispositivo può collegarsi.
await app.listen(process.env.PORT ?? 3000, '127.0.0.1');