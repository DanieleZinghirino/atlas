import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { HealthController } from './health.controller.js';

// "imports": HealthController ha bisogno di PrismaService, che arriva da PrismaModule.
@Module({ imports: [PrismaModule], controllers: [HealthController] })
export class HealthModule {}
