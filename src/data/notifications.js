import { daysAgo } from '../utils/dateUtils.js'

// Notifications are seeded per userId so each demo account opens to a
// realistic, relevant inbox instead of a shared global feed.
export const notificationsSeed = [
  // Student demo account (u-student-1)
  { id: 'n-1', userId: 'u-student-1', title: 'Complaint resolved', message: 'Your complaint GRV-2026-0001 "Wi-Fi unavailable in AI&DS lab 2" has been resolved.', read: false, at: daysAgo(9), link: '/student/complaints/c-1' },
  { id: 'n-2', userId: 'u-student-1', title: 'Feedback requested', message: 'Please share feedback on the resolution for GRV-2026-0001.', read: false, at: daysAgo(9), link: '/student/complaints/c-1' },
  { id: 'n-3', userId: 'u-student-1', title: 'Complaint assigned', message: 'Your complaint GRV-2026-0011 "Scholarship amount not credited" has been assigned to Dr. Naveen Kumar.', read: true, at: daysAgo(3), link: '/student/complaints/c-11' },
  { id: 'n-4', userId: 'u-student-1', title: 'Complaint escalated', message: 'Your complaint GRV-2026-0021 has been escalated due to delay beyond the SLA window.', read: true, at: daysAgo(1), link: '/student/complaints/c-21' },

  // Staff demo account (u-staff-1)
  { id: 'n-5', userId: 'u-staff-1', title: 'New complaint assigned', message: 'GRV-2026-0020 "Assignment marks not reflected in portal" has been assigned to you.', read: false, at: daysAgo(3), link: '/staff/complaints/c-20' },
  { id: 'n-6', userId: 'u-staff-1', title: 'High-priority complaint assigned', message: 'GRV-2026-0011 "Scholarship amount not credited" is marked High priority.', read: false, at: daysAgo(3), link: '/staff/complaints/c-11' },
  { id: 'n-7', userId: 'u-staff-1', title: 'Complaint deadline approaching', message: 'GRV-2026-0011 is nearing the 7-day SLA window.', read: true, at: daysAgo(1), link: '/staff/complaints/c-11' },

  // HOD demo account (u-hod-1)
  { id: 'n-8', userId: 'u-hod-1', title: 'Complaint escalated', message: 'GRV-2026-0031 "Insufficient safety gear in MECH foundry lab" has been escalated in your monitoring scope.', read: false, at: daysAgo(1), link: '/hod/escalated' },
  { id: 'n-9', userId: 'u-hod-1', title: 'Staff assignment required', message: '2 new complaints in the AI&DS department need to be assigned to staff.', read: false, at: daysAgo(1), link: '/hod/complaints' },
  { id: 'n-10', userId: 'u-hod-1', title: 'High-priority complaint', message: 'GRV-2026-0011 "Scholarship amount not credited" is marked High priority.', read: true, at: daysAgo(3), link: '/hod/complaints' },

  // Admin demo account (u-admin-1)
  { id: 'n-11', userId: 'u-admin-1', title: 'Escalated complaint', message: '4 complaints are currently in escalated status and need attention.', read: false, at: daysAgo(1), link: '/admin/escalated' },
  { id: 'n-12', userId: 'u-admin-1', title: 'Critical complaint', message: 'GRV-2026-0021 "Harassment complaint regarding a senior student" is marked Critical.', read: false, at: daysAgo(9), link: '/admin/complaints/c-21' },
  { id: 'n-13', userId: 'u-admin-1', title: 'New complaint', message: 'A new complaint GRV-2026-0032 has been submitted and needs review.', read: true, at: daysAgo(2), link: '/admin/complaints/c-32' },
]
