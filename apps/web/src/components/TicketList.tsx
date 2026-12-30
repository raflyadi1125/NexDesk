import type { ReactNode } from 'react'
import type { Ticket } from '../types/ticket'

type TicketListProps = {
  tickets: Ticket[]
  renderActions?: (ticket: Ticket) => ReactNode
}

export default function TicketList({ tickets, renderActions }: TicketListProps) {
  if (tickets.length === 0) return <p className="text-brand-100">Belum ada tiket.</p>

  return (
    <ul className="space-y-3">
      {tickets.map((ticket) => (
        <li key={ticket.id} className="gloss rounded-3xl p-5">
          <p className="text-sm text-brand-300">{ticket.ticketNumber}</p>
          <h2 className="font-semibold text-brand-50">{ticket.title}</h2>
          <p className="text-sm text-brand-100">
            {ticket.category} | {ticket.priority} | {ticket.status}
          </p>
          {ticket.technicianEmail && (
            <p className="text-sm text-brand-100">Teknisi: {ticket.technicianEmail}</p>
          )}
          {renderActions?.(ticket)}
        </li>
      ))}
    </ul>
  )
}