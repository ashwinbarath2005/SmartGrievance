import { getItem, setItem, removeItem, KEYS } from './storage.js'

// IMPORTANT: This is a mock, localStorage-based authentication layer meant
// only for demonstration. It compares plaintext passwords and stores an
// unsigned "session" object in localStorage. Replace this entirely with a
// real authentication provider (e.g. Supabase Auth) before production use.

export function login(email, password) {
  const users = getItem(KEYS.USERS, [])
  const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password)
  if (!user) return { ok: false, error: 'Invalid email or password.' }
  if (!user.active) return { ok: false, error: 'This account has been deactivated. Contact the admin office.' }
  const { password: _pw, ...safeUser } = user
  setItem(KEYS.SESSION, safeUser)
  return { ok: true, user: safeUser }
}

export function logout() {
  removeItem(KEYS.SESSION)
}

export function getSession() {
  return getItem(KEYS.SESSION, null)
}

export function updateSessionUser(patch) {
  const session = getSession()
  if (!session) return null
  const updated = { ...session, ...patch }
  setItem(KEYS.SESSION, updated)
  return updated
}
