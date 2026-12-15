import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module.js';

// Il modulo radice non ha controller propri: importa gli altri moduli.
// Ogni funzionalità futura (collection, documenti...) diventerà un modulo elencato qui.
@Module({ imports: [HealthModule] })
export class AppModule {}