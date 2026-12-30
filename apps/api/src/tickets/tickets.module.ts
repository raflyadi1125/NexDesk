import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';
import { TicketsController } from './tickets.controller.js';
import { TicketsRepository } from './tickets.repository.js';
import { TicketsService } from './tickets.service.js';

@Module({
  controllers: [TicketsController],
  providers: [TicketsService, TicketsRepository, PrismaService],
})
export class TicketsModule {}