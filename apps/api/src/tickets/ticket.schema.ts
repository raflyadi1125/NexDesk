import { z } from 'zod';

export const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as const;
export const STATUSES = [
  'OPEN', 'ASSIGNED', 'IN_PROGRESS', 'WAITING', 'RESOLVED', 'CLOSED', 'REOPENED',
] as const;

export const createTicketSchema = z.object({
  title: z.string().trim().min(5).max(120),
  description: z.string().trim().min(10).max(2000),
  category: z.string().trim().min(2),
  priority: z.enum(PRIORITIES),
  reporterEmail: z.email(),
});

export const assignTicketSchema = z.object({
  technicianEmail: z.email(),
});

export const changeStatusSchema = z
  .object({
    status: z.enum(STATUSES),
    reason: z.string().trim().min(5).optional(),
  })
  .refine((data) => data.status !== 'REOPENED' || data.reason, {
    message: 'Alasan wajib diisi untuk membuka kembali tiket',
    path: ['reason'],
  });

export type CreateTicketDto = z.infer<typeof createTicketSchema>;
export type AssignTicketDto = z.infer<typeof assignTicketSchema>;
export type ChangeStatusDto = z.infer<typeof changeStatusSchema>;
export type TicketStatus = (typeof STATUSES)[number];

export type Ticket = CreateTicketDto & {
  id: string;
  ticketNumber: string;
  status: TicketStatus;
  technicianEmail: string | null;
  createdAt: Date;
  updatedAt: Date;
};