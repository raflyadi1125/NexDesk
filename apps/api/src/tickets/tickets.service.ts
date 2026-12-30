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

  async findOne(id: string): Promise<Ticket> {
    const ticket = await this.repository.findById(id);
    if (!ticket) throw new NotFoundException('Tiket tidak ditemukan');
    return ticket;
  }

  create(dto: CreateTicketDto) {
    return this.repository.create(dto);
  }

  async assign(id: string, { technicianEmail }: AssignTicketDto) {
    const ticket = await this.findOne(id);
    if (ticket.status === 'RESOLVED' || ticket.status === 'CLOSED') {
      throw new ConflictException('Tiket yang sudah selesai tidak bisa ditugaskan');
    }

    const needsStatusChange = ticket.status === 'OPEN' || ticket.status === 'REOPENED';
    return this.repository.update(id, {
      technicianEmail,
      status: needsStatusChange ? 'ASSIGNED' : ticket.status,
    });
  }

  async changeStatus(id: string, { status }: ChangeStatusDto) {
    const ticket = await this.findOne(id);
    if (!ALLOWED_TRANSITIONS[ticket.status].includes(status)) {
      throw new ConflictException(`Status ${ticket.status} tidak bisa diubah ke ${status}`);
    }
    return this.repository.update(id, { status });
  }
}