// Thin wrapper around localStorage so the rest of the app never touches
// window.localStorage directly. This keeps a single seam that can later be
// swapped for real API / Supabase calls without touching every call site.

const PREFIX = 'smartgrievance:'

export function getItem(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch (err) {
    console.error(`storage.getItem failed for "${key}"`, err)
    return fallback
  }
}

export function setItem(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
    return true
  } catch (err) {
    console.error(`storage.setItem failed for "${key}"`, err)
    return false
  }
}

export function removeItem(key) {
  window.localStorage.removeItem(PREFIX + key)
}

export function clearAll() {
  Object.keys(window.localStorage)
    .filter((k) => k.startsWith(PREFIX))
    .forEach((k) => window.localStorage.removeItem(k))
}

export const KEYS = {
  SESSION: 'session',
  USERS: 'users',
  DEPARTMENTS: 'departments',
  CATEGORIES: 'categories',
  COMPLAINTS: 'complaints',
  NOTIFICATIONS: 'notifications',
  ANNOUNCEMENTS: 'announcements',
  SETTINGS: 'settings',
  THEME: 'theme',
  SEEDED: 'seeded_v1',
}
