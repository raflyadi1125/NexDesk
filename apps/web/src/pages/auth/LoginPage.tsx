import { useState, type SubmitEvent } from 'react'
import FormField from '../../components/FormField'
import { useAuth } from '../../hooks/useAuth'
import { inputClass } from '../../lib/styles'
import { ROLES, type Role } from '../../types/auth'

export default function LoginPage() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<Role>('EMPLOYEE')

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    await login({ email, password, role })
  }

  return (
    <main className="grid min-h-screen app-bg place-items-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 gloss rounded-3xl p-8">
        <h1 className="text-2xl font-bold text-brand-50">Masuk ke NexDesk</h1>
        <FormField label="Email">
          <input className={inputClass} type="email" required value={email}
            onChange={(event) => setEmail(event.target.value)} />
        </FormField>
        <FormField label="Kata sandi">
          <input className={inputClass} type="password" required minLength={8} value={password}
            onChange={(event) => setPassword(event.target.value)} />
        </FormField>
        <FormField label="Role (khusus demo)">
          <select className={inputClass} value={role}
            onChange={(event) => setRole(event.target.value as Role)}>
            {ROLES.map((option) => <option key={option}>{option}</option>)}
          </select>
        </FormField>
        <button className="w-full gloss-mint rounded-full py-2.5 font-semibold transition hover:brightness-110">
          Masuk
        </button>
      </form>
    </main>
  )
}