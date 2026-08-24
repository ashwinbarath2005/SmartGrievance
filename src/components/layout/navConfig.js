import {
  LayoutDashboard, FilePlus2, ListChecks, Megaphone, Bell, UserCircle,
  ClipboardList, Users2, TrendingUp, FileWarning, Building2, Tags,
  Settings, BarChart3,
} from 'lucide-react'

export const NAV_CONFIG = {
  student: [
    { to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/student/complaints/new', label: 'Submit Complaint', icon: FilePlus2 },
    { to: '/student/complaints', label: 'My Complaints', icon: ListChecks },
    { to: '/announcements', label: 'Announcements', icon: Megaphone },
    { to: '/notifications', label: 'Notifications', icon: Bell },
    { to: '/profile', label: 'Profile', icon: UserCircle },
  ],
  staff: [
    { to: '/staff/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/staff/complaints', label: 'Assigned Complaints', icon: ClipboardList },
    { to: '/notifications', label: 'Notifications', icon: Bell },
    { to: '/profile', label: 'Profile', icon: UserCircle },
  ],
  hod: [
    { to: '/hod/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/hod/complaints', label: 'Department Complaints', icon: ClipboardList },
    { to: '/hod/escalated', label: 'Escalated Complaints', icon: FileWarning },
    { to: '/hod/workload', label: 'Staff Workload', icon: Users2 },
    { to: '/hod/reports', label: 'Reports', icon: TrendingUp },
    { to: '/profile', label: 'Profile', icon: UserCircle },
  ],
  admin: [
    { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/complaints', label: 'All Complaints', icon: ClipboardList },
    { to: '/admin/escalated', label: 'Escalated Complaints', icon: FileWarning },
    { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
    { to: '/admin/users', label: 'Users', icon: Users2 },
    { to: '/admin/departments', label: 'Departments', icon: Building2 },
    { to: '/admin/categories', label: 'Categories', icon: Tags },
    { to: '/admin/announcements', label: 'Announcements', icon: Megaphone },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
    { to: '/profile', label: 'Profile', icon: UserCircle },
  ],
}

export const ROLE_LABELS = {
  student: 'Student',
  staff: 'Faculty',
  hod: 'HOD',
  admin: 'Admin',
}
