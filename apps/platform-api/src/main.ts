import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureApp } from './configure-app.js';

const app = await NestFactory.create(AppModule);
configureApp(app);
// Fa chiudere l'app in modo pulito (e quindi la connessione al database)
// quando il processo riceve Ctrl+C o un segnale di arresto.
app.enableShutdownHooks();
await app.listen(process.env.PORT ?? 3000, '127.0.0.1');
