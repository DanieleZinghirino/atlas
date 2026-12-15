import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

// "providers": le classi che questo modulo crea. "exports": le classi che
// gli altri moduli possono usare importando PrismaModule.
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
