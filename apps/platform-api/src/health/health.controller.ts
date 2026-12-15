import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Controller('health')
export class HealthController {
  // "private readonly prisma: PrismaService" fa tre cose in una riga: dichiara
  // il parametro, crea la proprietà this.prisma e dice a NestJS di iniettare
  // un PrismaService. È la Dependency Injection in azione.
  constructor(private readonly prisma: PrismaService) {}

  // "async" perché dentro aspettiamo il database; il risultato è una Promise.
  @Get()
  async check(): Promise<{ status: 'ok'; database: 'up' }> {
    try {
      // Query minima: se il database risponde, funziona. Il backtick è un
      // "tagged template": Prisma lo usa per eseguire SQL in modo sicuro.
      await this.prisma.$queryRaw`SELECT 1`;
    } catch {
      // Se la query fallisce rispondiamo 503 (servizio non disponibile).
      throw new ServiceUnavailableException({
        status: 'error',
        database: 'down',
      });
    }
    return { status: 'ok', database: 'up' };
  }
}
