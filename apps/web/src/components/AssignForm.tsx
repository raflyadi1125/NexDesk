import { useState, type SubmitEvent } from 'react'
import { inputClass } from '../lib/styles'
import type { Ticket } from '../types/ticket'

type AssignFormProps = {
  ticket: Ticket
  onAssign: (id: string, technicianEmail: string) => Promise<void>
}

export default function AssignForm({ ticket, onAssign }: AssignFormProps) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    setError('')
    try {
      await onAssign(ticket.id, email)
      setEmail('')
    } catch (cause) {
      setError((cause as Error).message)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex flex-wrap items-end gap-2">
      <input className={`${inputClass} flex-1`} type="email" required placeholder="Email teknisi"
        aria-label={`Email teknisi untuk ${ticket.ticketNumber}`} value={email}
        onChange={(event) => setEmail(event.target.value)} />
      <button className="gloss-mint rounded-full px-5 py-2.5 font-semibold">
        {ticket.technicianEmail ? 'Alihkan' : 'Tugaskan'}
      </button>
      {error && <p role="alert" className="w-full text-sm text-red-300">{error}</p>}
    </form>
  )
}