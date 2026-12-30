import { useState, type SubmitEvent } from 'react'
import { inputClass } from '../lib/styles'
import { PRIORITIES, type NewTicket, type Priority } from '../types/ticket'
import FormField from './FormField'

type TicketFormProps = {
  reporterEmail: string
  onSubmit: (ticket: NewTicket) => Promise<void>
}

const EMPTY_FORM = { title: '', description: '', category: '', priority: 'MEDIUM' as Priority }

export default function TicketForm({ reporterEmail, onSubmit }: TicketFormProps) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const update = (changes: Partial<typeof EMPTY_FORM>) =>
    setForm((current) => ({ ...current, ...changes }))

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    setIsSaving(true)
    setError('')
    try {
      await onSubmit({ ...form, reporterEmail })
      setForm(EMPTY_FORM)
    } catch (cause) {
      setError((cause as Error).message)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="gloss space-y-3 rounded-3xl p-5">
      <FormField label="Judul">
        <input className={inputClass} required minLength={5} maxLength={120} value={form.title}
          onChange={(event) => update({ title: event.target.value })} />
      </FormField>
      <FormField label="Deskripsi">
        <textarea className={inputClass} required minLength={10} maxLength={2000} rows={4}
          value={form.description}
          onChange={(event) => update({ description: event.target.value })} />
      </FormField>
      <FormField label="Kategori">
        <input className={inputClass} required minLength={2} value={form.category}
          onChange={(event) => update({ category: event.target.value })} />
      </FormField>
      <FormField label="Prioritas">
        <select className={inputClass} value={form.priority}
          onChange={(event) => update({ priority: event.target.value as Priority })}>
          {PRIORITIES.map((priority) => <option key={priority}>{priority}</option>)}
        </select>
      </FormField>
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
      <button disabled={isSaving}
        className="gloss-mint rounded-full px-6 py-2.5 font-semibold disabled:opacity-60">
        {isSaving ? 'Menyimpan...' : 'Buat tiket'}
      </button>
    </form>
  )
}