import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

// @Injectable dichiara che NestJS può creare e consegnare questa classe.
// "extends PrismaClient": il nostro servizio È un client Prisma, quindi ha
// tutti i suoi metodi (prisma.collection.findMany, $queryRaw, ...).
// "implements": promette di avere i metodi dei due "hook" del ciclo di vita.
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  // NestJS vede che il costruttore chiede un ConfigService e glielo passa.
  constructor(configService: ConfigService) {
    // L'adapter è il "driver" che parla con PostgreSQL. getOrThrow lancia un
    // errore se DATABASE_URL manca: meglio fermarsi all'avvio che a metà richiesta.
    const adapter = new PrismaPg({
      connectionString: configService.getOrThrow<string>('DATABASE_URL'),
    });
    // super() chiama il costruttore di PrismaClient, a cui diamo l'adapter.
    // Deve essere la prima istruzione che usa "this" (qui prima non ne servono).
    super({ adapter });
  }

  // Eseguito da NestJS quando il modulo parte: apre subito la connessione.
  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  // Eseguito alla chiusura dell'app: rilascia le connessioni.
  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
