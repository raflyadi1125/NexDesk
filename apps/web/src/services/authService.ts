import type { Credentials, Session } from '../types/auth'

// Tiruan sampai API NestJS tersedia.
export async function login({ email, role }: Credentials): Promise<Session> {
  return { email, role }
}