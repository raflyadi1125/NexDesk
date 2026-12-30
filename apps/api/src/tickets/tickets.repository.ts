import { Injectable } from '@nestjs/common';
import type { Ticket } from './ticket.schema.js';

// Penyimpanan sementara di memori. Nanti diganti dengan Prisma.
@Injectable()
export class TicketsRepository {
  private readonly tickets = new Map<string, Ticket>();

  findAll(): Ticket[] {
    return [...this.tickets.values()];
  }

  findById(id: string): Ticket | undefined {
    return this.tickets.get(id);
  }

  save(ticket: Ticket): Ticket {
    this.tickets.set(ticket.id, ticket);
    return ticket;
  }

  count(): number {
    return this.tickets.size;
  }
}