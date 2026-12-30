import { useEffect, useState } from 'react'
import * as ticketService from '../services/ticketService'
import type { Ticket } from '../types/ticket'

export function useAllTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    ticketService
      .getTickets()
      .then(setTickets)
      .catch((cause: Error) => setError(cause.message))
      .finally(() => setIsLoading(false))
  }, [])

  const replace = (updated: Ticket) =>
    setTickets((current) => current.map((ticket) => (ticket.id === updated.id ? updated : ticket)))

  async function assign(id: string, technicianEmail: string) {
    replace(await ticketService.assignTicket(id, technicianEmail))
  }

  async function changeStatus(id: string, status: string) {
    replace(await ticketService.changeStatus(id, status))
  }

  return { tickets, error, isLoading, assign, changeStatus }
}