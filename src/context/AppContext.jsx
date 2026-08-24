import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import { getItem, setItem, KEYS } from '../utils/storage.js'
import { seedIfEmpty, resetDemoData, DEFAULT_SETTINGS } from '../utils/seed.js'
import { nextComplaintId, addTimelineEntry } from '../utils/complaintUtils.js'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  seedIfEmpty()

  const [users, setUsers] = useState(() => getItem(KEYS.USERS, []))
  const [departments, setDepartments] = useState(() => getItem(KEYS.DEPARTMENTS, []))
  const [categories, setCategories] = useState(() => getItem(KEYS.CATEGORIES, []))
  const [complaints, setComplaints] = useState(() => getItem(KEYS.COMPLAINTS, []))
  const [notifications, setNotifications] = useState(() => getItem(KEYS.NOTIFICATIONS, []))
  const [announcements, setAnnouncements] = useState(() => getItem(KEYS.ANNOUNCEMENTS, []))
  const [settings, setSettings] = useState(() => getItem(KEYS.SETTINGS, DEFAULT_SETTINGS))
  const [theme, setTheme] = useState(() => getItem(KEYS.THEME, 'light'))

  useEffect(() => { setItem(KEYS.USERS, users) }, [users])
  useEffect(() => { setItem(KEYS.DEPARTMENTS, departments) }, [departments])
  useEffect(() => { setItem(KEYS.CATEGORIES, categories) }, [categories])
  useEffect(() => { setItem(KEYS.COMPLAINTS, complaints) }, [complaints])
  useEffect(() => { setItem(KEYS.NOTIFICATIONS, notifications) }, [notifications])
  useEffect(() => { setItem(KEYS.ANNOUNCEMENTS, announcements) }, [announcements])
  useEffect(() => { setItem(KEYS.SETTINGS, settings) }, [settings])
  useEffect(() => {
    setItem(KEYS.THEME, theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])

  // ---- Complaints ----
  const addComplaint = useCallback((payload) => {
    let created
    setComplaints((prev) => {
      const complaintId = nextComplaintId(prev, settings.complaintPrefix)
      const now = new Date().toISOString()
      created = {
        id: `c-${Date.now()}`,
        complaintId,
        status: 'Pending',
        assignedTo: null,
        assignedStaffName: null,
        submittedAt: now,
        updatedAt: now,
        resolvedAt: null,
        resolution: null,
        feedback: null,
        attachment: payload.attachment || null,
        timeline: [{ status: 'Pending', actor: payload.anonymous ? 'Anonymous' : payload.studentName, action: 'Complaint submitted', note: '', at: now }],
        ...payload,
      }
      return [created, ...prev]
    })
    return created
  }, [settings.complaintPrefix])

  const updateComplaintRecord = useCallback((id, updater) => {
    setComplaints((prev) => prev.map((c) => (c.id === id ? updater(c) : c)))
  }, [])

  const changeComplaintStatus = useCallback((id, { status, actor, action, note }) => {
    setComplaints((prev) => prev.map((c) => {
      if (c.id !== id) return c
      const updated = addTimelineEntry(c, { status, actor, action, note })
      const patch = { ...updated, status }
      if (status === 'Resolved' || status === 'Rejected') {
        patch.resolvedAt = new Date().toISOString()
        if (note) patch.resolution = note
      }
      return patch
    }))
  }, [])

  const assignComplaint = useCallback((id, staffId, staffName, actor = 'Admin Office') => {
    setComplaints((prev) => prev.map((c) => {
      if (c.id !== id) return c
      const updated = addTimelineEntry(c, { status: 'Assigned', actor, action: `Assigned to ${staffName}` })
      return { ...updated, status: 'Assigned', assignedTo: staffId, assignedStaffName: staffName }
    }))
  }, [])

  const updateComplaintFields = useCallback((id, patch) => {
    setComplaints((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch, updatedAt: new Date().toISOString() } : c)))
  }, [])

  const submitFeedback = useCallback((id, feedback) => {
    setComplaints((prev) => prev.map((c) => (c.id === id ? { ...c, feedback: { ...feedback, at: new Date().toISOString() } } : c)))
  }, [])

  // ---- Notifications ----
  const addNotification = useCallback((notif) => {
    setNotifications((prev) => [{ id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, read: false, at: new Date().toISOString(), ...notif }, ...prev])
  }, [])

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }, [])

  const markAllNotificationsRead = useCallback((userId) => {
    setNotifications((prev) => prev.map((n) => (n.userId === userId ? { ...n, read: true } : n)))
  }, [])

  // ---- Users ----
  const addUser = useCallback((user) => {
    setUsers((prev) => [{ id: `u-${Date.now()}`, active: true, ...user }, ...prev])
  }, [])
  const updateUserRecord = useCallback((id, patch) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...patch } : u)))
  }, [])

  // ---- Departments ----
  const addDepartment = useCallback((dep) => {
    setDepartments((prev) => [...prev, { id: `dep-${Date.now()}`, active: true, ...dep }])
  }, [])
  const updateDepartment = useCallback((id, patch) => {
    setDepartments((prev) => prev.map((d) => (d.id === id ? { ...d, ...patch } : d)))
  }, [])

  // ---- Categories ----
  const addCategory = useCallback((cat) => {
    setCategories((prev) => [...prev, { id: `cat-${Date.now()}`, active: true, ...cat }])
  }, [])
  const updateCategory = useCallback((id, patch) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)))
  }, [])
  const deleteCategory = useCallback((id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id))
  }, [])

  // ---- Announcements ----
  const addAnnouncement = useCallback((ann) => {
    setAnnouncements((prev) => [{ id: `ann-${Date.now()}`, date: new Date().toISOString(), author: 'Admin Office', ...ann }, ...prev])
  }, [])

  // ---- Settings / reset ----
  const updateSettings = useCallback((patch) => {
    setSettings((prev) => ({ ...prev, ...patch }))
  }, [])

  const resetDemo = useCallback(() => {
    resetDemoData()
    setUsers(getItem(KEYS.USERS, []))
    setDepartments(getItem(KEYS.DEPARTMENTS, []))
    setCategories(getItem(KEYS.CATEGORIES, []))
    setComplaints(getItem(KEYS.COMPLAINTS, []))
    setNotifications(getItem(KEYS.NOTIFICATIONS, []))
    setAnnouncements(getItem(KEYS.ANNOUNCEMENTS, []))
    setSettings(getItem(KEYS.SETTINGS, DEFAULT_SETTINGS))
  }, [])

  const departmentName = useCallback((id) => departments.find((d) => d.id === id)?.name || id, [departments])

  const value = useMemo(() => ({
    users, departments, categories, complaints, notifications, announcements, settings, theme,
    toggleTheme,
    addComplaint, updateComplaintRecord, changeComplaintStatus, assignComplaint, updateComplaintFields, submitFeedback,
    addNotification, markNotificationRead, markAllNotificationsRead,
    addUser, updateUserRecord,
    addDepartment, updateDepartment,
    addCategory, updateCategory, deleteCategory,
    addAnnouncement,
    updateSettings, resetDemo,
    departmentName,
  }), [users, departments, categories, complaints, notifications, announcements, settings, theme, toggleTheme, addComplaint, updateComplaintRecord, changeComplaintStatus, assignComplaint, updateComplaintFields, submitFeedback, addNotification, markNotificationRead, markAllNotificationsRead, addUser, updateUserRecord, addDepartment, updateDepartment, addCategory, updateCategory, deleteCategory, addAnnouncement, updateSettings, resetDemo, departmentName])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
