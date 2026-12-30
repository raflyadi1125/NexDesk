import { randomUUID } from 'node:crypto';
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import type {
  AssignTicketDto,
  ChangeStatusDto,
  CreateTicketDto,
  Ticket,
  TicketStatus,
} from './ticket.schema.js';
import { TicketsRepository } from './tickets.repository.js';

// ASSIGNED hanya bisa dicapai lewat endpoint penugasan.
const ALLOWED_TRANSITIONS: Record<TicketStatus, TicketStatus[]> = {
  OPEN: [],
  ASSIGNED: ['IN_PROGRESS'],
  IN_PROGRESS: ['WAITING', 'RESOLVED'],
  WAITING: ['IN_PROGRESS'],
  RESOLVED: ['CLOSED', 'REOPENED'],
  CLOSED: ['REOPENED'],
  REOPENED: [],
};

@Injectable()
export class TicketsService {
  constructor(private readonly repository: TicketsRepository) {}

  findAll() {
    return this.repository.findAll();
  }

  findOne(id: string): Ticket {
    const ticket = this.repository.findById(id);
    if (!ticket) throw new NotFoundException('Tiket tidak ditemukan');
    return ticket;
  }

  create(dto: CreateTicketDto) {
    const now = new Date();
    const sequence = String(this.repository.count() + 1).padStart(6, '0');

    return this.repository.save({
      ...dto,
      id: randomUUID(),
      ticketNumber: `NXD-${now.getFullYear()}-${sequence}`,
      status: 'OPEN',
      technicianEmail: null,
      createdAt: now,
      updatedAt: now,
    });
  }

  assign(id: string, { technicianEmail }: AssignTicketDto) {
    const ticket = this.findOne(id);
    if (ticket.status === 'RESOLVED' || ticket.status === 'CLOSED') {
      throw new ConflictException('Tiket yang sudah selesai tidak bisa ditugaskan');
    }

    const needsStatusChange = ticket.status === 'OPEN' || ticket.status === 'REOPENED';
    return this.update(ticket, {
      technicianEmail,
      status: needsStatusChange ? 'ASSIGNED' : ticket.status,
    });
  }

  changeStatus(id: string, { status }: ChangeStatusDto) {
    const ticket = this.findOne(id);
    if (!ALLOWED_TRANSITIONS[ticket.status].includes(status)) {
      throw new ConflictException(`Status ${ticket.status} tidak bisa diubah ke ${status}`);
    }
    return this.update(ticket, { status });
  }

  private update(ticket: Ticket, changes: Partial<Ticket>) {
    return this.repository.save({ ...ticket, ...changes, updatedAt: new Date() });
  }
}