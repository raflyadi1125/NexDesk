import { Injectable } from '@nestjs/common';
import type { Ticket as TicketRecord } from '@nexdesk/database';
import { PrismaService } from './prisma.service.js';
import type { CreateTicketDto, Ticket } from './ticket.schema.js';

type TicketChanges = Partial<Pick<Ticket, 'status' | 'technicianEmail'>>;

@Injectable()
export class TicketsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Ticket[]> {
    const records = await this.prisma.client.ticket.findMany({ orderBy: { createdAt: 'desc' } });
    return records.map(toTicket);
  }

  async findById(id: string): Promise<Ticket | undefined> {
    const record = await this.prisma.client.ticket.findUnique({ where: { id } });
    return record ? toTicket(record) : undefined;
  }

  async create(data: CreateTicketDto): Promise<Ticket> {
    return toTicket(await this.prisma.client.ticket.create({ data }));
  }

  async update(id: string, data: TicketChanges): Promise<Ticket> {
    return toTicket(await this.prisma.client.ticket.update({ where: { id }, data }));
  }
}

function toTicket({ number, ...record }: TicketRecord): Ticket {
  const sequence = String(number).padStart(6, '0');
  return { ...record, ticketNumber: `NXD-${record.createdAt.getFullYear()}-${sequence}` };
}