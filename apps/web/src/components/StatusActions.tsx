import { useState } from 'react'
import type { Ticket } from '../types/ticket'

// Aksi yang boleh dilakukan teknisi dari setiap status.
const NEXT_STEPS: Record<string, { status: string; label: string }[]> = {
  ASSIGNED: [{ status: 'IN_PROGRESS', label: 'Mulai kerjakan' }],
  IN_PROGRESS: [
    { status: 'WAITING', label: 'Tunggu informasi' },
    { status: 'RESOLVED', label: 'Selesaikan' },
  ],
  WAITING: [{ status: 'IN_PROGRESS', label: 'Lanjutkan' }],
}

type StatusActionsProps = {
  ticket: Ticket
  onChange: (id: string, status: string) => Promise<void>
}

export default function StatusActions({ ticket, onChange }: StatusActionsProps) {
  const [error, setError] = useState('')

  async function handleClick(status: string) {
    setError('')
    try {
      await onChange(ticket.id, status)
    } catch (cause) {
      setError((cause as Error).message)
    }
  }

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {NEXT_STEPS[ticket.status]?.map((step) => (
        <button key={step.status} onClick={() => handleClick(step.status)}
          className="gloss-mint rounded-full px-5 py-2 font-semibold">
          {step.label}
        </button>
      ))}
      {error && <p role="alert" className="w-full text-sm text-red-300">{error}</p>}
    </div>
  )
}