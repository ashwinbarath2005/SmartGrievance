import { getItem, setItem, KEYS } from './storage.js'
import { usersSeed } from '../data/users.js'
import { departmentsSeed } from '../data/departments.js'
import { categoriesSeed } from '../data/categories.js'
import { complaintsSeed } from '../data/complaints.js'
import { notificationsSeed } from '../data/notifications.js'
import { announcementsSeed } from '../data/announcements.js'

export const DEFAULT_SETTINGS = {
  collegeName: 'Smart University College',
  complaintPrefix: 'GRV',
  escalationDays: 7,
  defaultPriority: 'Medium',
}

export function seedIfEmpty() {
  const alreadySeeded = getItem(KEYS.SEEDED, false)
  if (alreadySeeded) return

  setItem(KEYS.USERS, usersSeed)
  setItem(KEYS.DEPARTMENTS, departmentsSeed)
  setItem(KEYS.CATEGORIES, categoriesSeed)
  setItem(KEYS.COMPLAINTS, complaintsSeed)
  setItem(KEYS.NOTIFICATIONS, notificationsSeed)
  setItem(KEYS.ANNOUNCEMENTS, announcementsSeed)
  setItem(KEYS.SETTINGS, DEFAULT_SETTINGS)
  setItem(KEYS.SEEDED, true)
}

export function resetDemoData() {
  setItem(KEYS.USERS, usersSeed)
  setItem(KEYS.DEPARTMENTS, departmentsSeed)
  setItem(KEYS.CATEGORIES, categoriesSeed)
  setItem(KEYS.COMPLAINTS, complaintsSeed)
  setItem(KEYS.NOTIFICATIONS, notificationsSeed)
  setItem(KEYS.ANNOUNCEMENTS, announcementsSeed)
  setItem(KEYS.SETTINGS, DEFAULT_SETTINGS)
  setItem(KEYS.SEEDED, true)
}
