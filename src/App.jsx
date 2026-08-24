import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import { AppProvider } from './context/AppContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'

import Login from './pages/auth/Login.jsx'
import NotFound from './pages/errors/NotFound.jsx'
import Unauthorized from './pages/errors/Unauthorized.jsx'
import Announcements from './pages/Announcements.jsx'
import Notifications from './pages/Notifications.jsx'
import Profile from './pages/Profile.jsx'

import StudentDashboard from './pages/student/StudentDashboard.jsx'
import SubmitComplaint from './pages/student/SubmitComplaint.jsx'
import MyComplaints from './pages/student/MyComplaints.jsx'
import StudentComplaintDetail from './pages/student/ComplaintDetail.jsx'

import StaffDashboard from './pages/staff/StaffDashboard.jsx'
import StaffComplaints from './pages/staff/StaffComplaints.jsx'
import StaffComplaintDetail from './pages/staff/StaffComplaintDetail.jsx'

import HodDashboard from './pages/hod/HodDashboard.jsx'
import HodComplaints from './pages/hod/HodComplaints.jsx'
import HodComplaintDetail from './pages/hod/HodComplaintDetail.jsx'
import HodEscalated from './pages/hod/HodEscalated.jsx'
import HodWorkload from './pages/hod/HodWorkload.jsx'
import HodReports from './pages/hod/HodReports.jsx'

import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminComplaints from './pages/admin/AdminComplaints.jsx'
import AdminComplaintDetail from './pages/admin/AdminComplaintDetail.jsx'
import AdminEscalated from './pages/admin/AdminEscalated.jsx'
import AdminAnalytics from './pages/admin/AdminAnalytics.jsx'
import AdminUsers from './pages/admin/AdminUsers.jsx'
import AdminDepartments from './pages/admin/AdminDepartments.jsx'
import AdminCategories from './pages/admin/AdminCategories.jsx'
import AdminAnnouncements from './pages/admin/AdminAnnouncements.jsx'
import AdminSettings from './pages/admin/AdminSettings.jsx'

const ROLE_HOME = { student: '/student/dashboard', staff: '/staff/dashboard', hod: '/hod/dashboard', admin: '/admin/dashboard' }

function RootRedirect() {
  const { user, isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <Navigate to={ROLE_HOME[user.role] || '/login'} replace />
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppProvider>
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/login" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Shared pages available to any authenticated role */}
            <Route path="/announcements" element={<ProtectedRoute roles={['student', 'staff', 'hod', 'admin']}><Announcements /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute roles={['student', 'staff', 'hod', 'admin']}><Notifications /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute roles={['student', 'staff', 'hod', 'admin']}><Profile /></ProtectedRoute>} />

            {/* Student */}
            <Route path="/student/dashboard" element={<ProtectedRoute roles={['student']}><StudentDashboard /></ProtectedRoute>} />
            <Route path="/student/complaints/new" element={<ProtectedRoute roles={['student']}><SubmitComplaint /></ProtectedRoute>} />
            <Route path="/student/complaints" element={<ProtectedRoute roles={['student']}><MyComplaints /></ProtectedRoute>} />
            <Route path="/student/complaints/:id" element={<ProtectedRoute roles={['student']}><StudentComplaintDetail /></ProtectedRoute>} />

            {/* Staff */}
            <Route path="/staff/dashboard" element={<ProtectedRoute roles={['staff']}><StaffDashboard /></ProtectedRoute>} />
            <Route path="/staff/complaints" element={<ProtectedRoute roles={['staff']}><StaffComplaints /></ProtectedRoute>} />
            <Route path="/staff/complaints/:id" element={<ProtectedRoute roles={['staff']}><StaffComplaintDetail /></ProtectedRoute>} />

            {/* HOD */}
            <Route path="/hod/dashboard" element={<ProtectedRoute roles={['hod']}><HodDashboard /></ProtectedRoute>} />
            <Route path="/hod/complaints" element={<ProtectedRoute roles={['hod']}><HodComplaints /></ProtectedRoute>} />
            <Route path="/hod/complaints/:id" element={<ProtectedRoute roles={['hod']}><HodComplaintDetail /></ProtectedRoute>} />
            <Route path="/hod/escalated" element={<ProtectedRoute roles={['hod']}><HodEscalated /></ProtectedRoute>} />
            <Route path="/hod/workload" element={<ProtectedRoute roles={['hod']}><HodWorkload /></ProtectedRoute>} />
            <Route path="/hod/reports" element={<ProtectedRoute roles={['hod']}><HodReports /></ProtectedRoute>} />

            {/* Admin */}
            <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/complaints" element={<ProtectedRoute roles={['admin']}><AdminComplaints /></ProtectedRoute>} />
            <Route path="/admin/complaints/:id" element={<ProtectedRoute roles={['admin']}><AdminComplaintDetail /></ProtectedRoute>} />
            <Route path="/admin/escalated" element={<ProtectedRoute roles={['admin']}><AdminEscalated /></ProtectedRoute>} />
            <Route path="/admin/analytics" element={<ProtectedRoute roles={['admin']}><AdminAnalytics /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><AdminUsers /></ProtectedRoute>} />
            <Route path="/admin/departments" element={<ProtectedRoute roles={['admin']}><AdminDepartments /></ProtectedRoute>} />
            <Route path="/admin/categories" element={<ProtectedRoute roles={['admin']}><AdminCategories /></ProtectedRoute>} />
            <Route path="/admin/announcements" element={<ProtectedRoute roles={['admin']}><AdminAnnouncements /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute roles={['admin']}><AdminSettings /></ProtectedRoute>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppProvider>
      </AuthProvider>
    </ToastProvider>
  )
}
