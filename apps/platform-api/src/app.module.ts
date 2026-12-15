import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from './health/health.module.js';

// ConfigModule.forRoot carica il file .env della cartella da cui parte il
// programma (apps/platform-api). "isGlobal: true" rende ConfigService
// disponibile ovunque senza doverlo importare in ogni modulo.
@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), HealthModule],
})
export class AppModule {}
