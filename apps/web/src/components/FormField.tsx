import type { ReactNode } from 'react'

export default function FormField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-medium text-brand-100">
      {label}
      {children}
    </label>
  )
}