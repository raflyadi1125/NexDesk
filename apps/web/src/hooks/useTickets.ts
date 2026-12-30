import { useEffect, useState } from 'react'
import * as ticketService from '../services/ticketService'
import type { NewTicket, Ticket } from '../types/ticket'

export function useTickets(reporterEmail: string) {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Penyaringan ini hanya untuk tampilan, bukan pengamanan.
    ticketService
      .getTickets()
      .then((all) => setTickets(all.filter((ticket) => ticket.reporterEmail === reporterEmail)))
      .catch((cause: Error) => setError(cause.message))
      .finally(() => setIsLoading(false))
  }, [reporterEmail])

  async function addTicket(ticket: NewTicket) {
    const created = await ticketService.createTicket(ticket)
    setTickets((current) => [created, ...current])
    setError('')
  }

  return { tickets, error, isLoading, addTicket }
}