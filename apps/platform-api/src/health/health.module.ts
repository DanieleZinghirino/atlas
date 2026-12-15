// Module è il decoratore che trasforma una classe in un modulo NestJS.
import { Module } from '@nestjs/common';
// Importa il controller appena scritto. Il percorso è relativo (./ = stessa cartella)
import { HealthController } from './health.controller.js';

// Il modulo dichiara quali controller contiene. Le graffe sono un oggetto di configurazione.
@Module({ controllers: [HealthController] })
// La classe è vuota: serve solo da contenitore per il decoratore.
export class HealthModule {}