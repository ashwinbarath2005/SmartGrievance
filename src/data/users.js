// NOTE: Plaintext passwords are used here ONLY because this project runs entirely on
// mock/local data for demonstration purposes. Never store or compare plaintext
// passwords in a real application — replace this with Supabase Auth before production use.

export const usersSeed = [
  // ---- STUDENTS ----
  {
    id: 'u-student-1',
    name: 'Aravind Kumar',
    email: 'student@college.edu',
    password: 'student123',
    role: 'student',
    department: 'dep-aids',
    studentId: 'STU2024001',
    phone: '+91 90000 00001',
    avatar: 'AK',
    active: true,
  },
  { id: 'u-student-2', name: 'Divya Priyadharshini', email: 'divya.p@college.edu', password: 'student123', role: 'student', department: 'dep-cse', studentId: 'STU2024002', phone: '+91 90000 00002', avatar: 'DP', active: true },
  { id: 'u-student-3', name: 'Karthik Raja', email: 'karthik.r@college.edu', password: 'student123', role: 'student', department: 'dep-ece', studentId: 'STU2024003', phone: '+91 90000 00003', avatar: 'KR', active: true },
  { id: 'u-student-4', name: 'Meena Lakshmi', email: 'meena.l@college.edu', password: 'student123', role: 'student', department: 'dep-mech', studentId: 'STU2024004', phone: '+91 90000 00004', avatar: 'ML', active: true },
  { id: 'u-student-5', name: 'Rahul Sharma', email: 'rahul.s@college.edu', password: 'student123', role: 'student', department: 'dep-civil', studentId: 'STU2024005', phone: '+91 90000 00005', avatar: 'RS', active: true },
  { id: 'u-student-6', name: 'Sowmiya Ganesh', email: 'sowmiya.g@college.edu', password: 'student123', role: 'student', department: 'dep-eee', studentId: 'STU2024006', phone: '+91 90000 00006', avatar: 'SG', active: true },
  { id: 'u-student-7', name: 'Vignesh Babu', email: 'vignesh.b@college.edu', password: 'student123', role: 'student', department: 'dep-aids', studentId: 'STU2024007', phone: '+91 90000 00007', avatar: 'VB', active: true },
  { id: 'u-student-8', name: 'Anitha Rose', email: 'anitha.r@college.edu', password: 'student123', role: 'student', department: 'dep-cse', studentId: 'STU2024008', phone: '+91 90000 00008', avatar: 'AR', active: true },
  { id: 'u-student-9', name: 'Praveen Dhanush', email: 'praveen.d@college.edu', password: 'student123', role: 'student', department: 'dep-ece', studentId: 'STU2024009', phone: '+91 90000 00009', avatar: 'PD', active: true },
  { id: 'u-student-10', name: 'Harini Sundar', email: 'harini.s@college.edu', password: 'student123', role: 'student', department: 'dep-aids', studentId: 'STU2024010', phone: '+91 90000 00010', avatar: 'HS', active: true },

  // ---- FACULTY / STAFF ----
  {
    id: 'u-staff-1',
    name: 'Dr. Naveen Kumar',
    email: 'faculty@college.edu',
    password: 'faculty123',
    role: 'staff',
    department: 'dep-aids',
    employeeId: 'FAC1001',
    phone: '+91 91111 00001',
    avatar: 'NK',
    active: true,
  },
  { id: 'u-staff-2', name: 'Prof. Lakshmi Narayanan', email: 'lakshmi.n@college.edu', password: 'faculty123', role: 'staff', department: 'dep-cse', employeeId: 'FAC1002', phone: '+91 91111 00002', avatar: 'LN', active: true },
  { id: 'u-staff-3', name: 'Prof. Suresh Babu', email: 'suresh.b@college.edu', password: 'faculty123', role: 'staff', department: 'dep-ece', employeeId: 'FAC1003', phone: '+91 91111 00003', avatar: 'SB', active: true },
  { id: 'u-staff-4', name: 'Dr. Kavitha Rangan', email: 'kavitha.r@college.edu', password: 'faculty123', role: 'staff', department: 'dep-mech', employeeId: 'FAC1004', phone: '+91 91111 00004', avatar: 'KR', active: true },
  { id: 'u-staff-5', name: 'Prof. Arjun Menon', email: 'arjun.m@college.edu', password: 'faculty123', role: 'staff', department: 'dep-admin', employeeId: 'FAC1005', phone: '+91 91111 00005', avatar: 'AM', active: true },
  { id: 'u-staff-6', name: 'Dr. Priya Venkatesh', email: 'priya.v@college.edu', password: 'faculty123', role: 'staff', department: 'dep-civil', employeeId: 'FAC1006', phone: '+91 91111 00006', avatar: 'PV', active: true },

  // ---- HODs ----
  {
    id: 'u-hod-1',
    name: 'Dr. Rajeshwari Balan',
    email: 'hod@college.edu',
    password: 'hod123',
    role: 'hod',
    department: 'dep-aids',
    employeeId: 'HOD001',
    phone: '+91 92222 00001',
    avatar: 'RB',
    active: true,
  },
  { id: 'u-hod-2', name: 'Dr. Mohan Das', email: 'mohan.d@college.edu', password: 'hod123', role: 'hod', department: 'dep-cse', employeeId: 'HOD002', phone: '+91 92222 00002', avatar: 'MD', active: true },
  { id: 'u-hod-3', name: 'Dr. Geetha Subramanian', email: 'geetha.s@college.edu', password: 'hod123', role: 'hod', department: 'dep-ece', employeeId: 'HOD003', phone: '+91 92222 00003', avatar: 'GS', active: true },

  // ---- ADMIN ----
  {
    id: 'u-admin-1',
    name: 'Admin Office',
    email: 'admin@college.edu',
    password: 'admin123',
    role: 'admin',
    department: 'dep-admin',
    employeeId: 'ADM001',
    phone: '+91 93333 00001',
    avatar: 'AO',
    active: true,
  },
]

export const DEMO_ACCOUNTS = [
  { role: 'student', label: 'Login as Student', email: 'student@college.edu', password: 'student123' },
  { role: 'staff', label: 'Login as Faculty', email: 'faculty@college.edu', password: 'faculty123' },
  { role: 'hod', label: 'Login as HOD', email: 'hod@college.edu', password: 'hod123' },
  { role: 'admin', label: 'Login as Admin', email: 'admin@college.edu', password: 'admin123' },
]
