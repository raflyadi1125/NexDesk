import { createContext, useState, type ReactNode } from 'react'
import * as authService from '../services/authService'
import type { Credentials, Session } from '../types/auth'

type AuthContextValue = {
  session: Session | null
  login: (credentials: Credentials) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)

  const login = async (credentials: Credentials) => setSession(await authService.login(credentials))
  const logout = () => setSession(null)

  return <AuthContext value={{ session, login, logout }}>{children}</AuthContext>
}