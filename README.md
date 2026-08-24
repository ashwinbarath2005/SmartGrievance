Live Link : https://smart-grievance-one.vercel.app/login

# SmartGrievance — Digital Student Complaint & Grievance Management System

SmartGrievance is a centralized complaint and grievance management platform built for **Smart University College**. It gives students a clear way to raise and track grievances, and gives faculty, HODs, and administrators structured tools to review, assign, resolve, and analyze them.

This build runs entirely on **local mock data** (no backend, no signup, no API keys) so it works immediately after `npm install && npm run dev` — while still being structured so it can be migrated to a real backend (e.g. Supabase) later.

---

## 1. Features

**Student**
- Submit complaints with category, department, priority, description, optional attachment and anonymous toggle
- Track complaint status on a visual timeline
- View complaint history with search/filter/sort
- View announcements, receive notifications, give feedback after resolution

**Staff / Faculty**
- View complaints assigned to them
- Update status, add action taken and internal remarks, resolve complaints

**HOD**
- Department dashboard with charts (category, status, weekly trend)
- Assign/reassign complaints to staff, monitor staff workload
- View and manage escalated complaints, department reports

**Admin**
- Full KPI dashboard (total, pending, in progress, resolved, escalated, avg. resolution time, resolution rate)
- Manage all complaints: assign, reassign, change department/priority/status, escalate
- 6-chart analytics page (category, department, status, monthly trend, avg. resolution time, priority)
- Manage students, faculty, HODs, departments, categories, announcements
- System settings (college name, complaint ID prefix, escalation window, default priority) and demo data reset

**Platform-wide**
- Role-based protected routing (a role can never access another role's pages, even via direct URL)
- Toast notifications, confirmation dialogs, empty/loading/error states
- Global light/dark theme toggle (persisted)
- Fully responsive: tables convert to cards on mobile, sidebar becomes a drawer
- Demo login buttons for instant walkthroughs during presentations

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Language | JavaScript (no TypeScript) |
| Styling | Tailwind CSS |
| Routing | React Router DOM v6 |
| Charts | Recharts |
| Icons | Lucide React |
| Data | Mock data + localStorage (see below) |

No Supabase, Firebase, or paid APIs are required to run this project.

---

## 3. Folder Structure

```
SmartGrievance/
├── src/
│   ├── components/
│   │   ├── layout/        # Sidebar, Navbar, DashboardLayout, nav config
│   │   ├── cards/          # StatCard
│   │   ├── tables/         # ComplaintTable, FilterBar
│   │   ├── modals/         # Modal, ConfirmDialog
│   │   ├── forms/          # FormField, SearchInput, StarRating, FileDrop
│   │   ├── charts/         # Recharts wrappers (bar/line/pie)
│   │   ├── notifications/  # NotificationDropdown
│   │   ├── badges/         # StatusBadge, PriorityBadge, Pill
│   │   └── common/         # EmptyState, LoadingSpinner, ErrorState, StatusTimeline
│   ├── pages/
│   │   ├── auth/            # Login
│   │   ├── student/         # Dashboard, Submit, My Complaints, Detail
│   │   ├── staff/           # Dashboard, Assigned Complaints, Detail
│   │   ├── hod/              # Dashboard, Complaints, Detail, Escalated, Workload, Reports
│   │   ├── admin/            # Dashboard, Complaints, Detail, Escalated, Analytics, Users, Departments, Categories, Announcements, Settings
│   │   └── errors/           # 404, Unauthorized
│   ├── data/                 # Seed data: users, departments, categories, complaints, notifications, announcements
│   ├── context/              # AuthContext, AppContext, ToastContext
│   ├── utils/                # storage, auth, seed, dateUtils, complaintUtils
│   ├── routes/                # ProtectedRoute
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── index.html
```

---

## 4. Installation & Running Locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

---

## 5. Demo Login Credentials

Use the demo buttons on the login screen, or enter these manually:

| Role | Email | Password |
|---|---|---|
| Student | `student@college.edu` | `student123` |
| Faculty / Staff | `faculty@college.edu` | `faculty123` |
| HOD | `hod@college.edu` | `hod123` |
| Admin | `admin@college.edu` | `admin123` |

---

## 6. Mock Data

On first load, `src/utils/seed.js` seeds localStorage with:
- 20 users (10 students, 6 faculty, 3 HODs, 1 admin) across 7 departments
- 32 realistic complaints spanning every category, priority, and status, with full status timelines
- Notifications and announcements

Admin → **Settings → Reset Demo Data** restores everything to this original state at any time.

---

## 7. LocalStorage Architecture

All persisted data lives under keys prefixed `smartgrievance:` (see `src/utils/storage.js`), including the session, users, departments, categories, complaints, notifications, announcements, settings, and theme. `AppContext` and `AuthContext` read/write through this single storage layer, so no component talks to `window.localStorage` directly — this makes it straightforward to later swap the storage layer for real API calls.

**Security note:** the mock authentication in `src/utils/auth.js` compares plaintext passwords stored in `src/data/users.js` and is intended purely for demonstration. **Do not reuse this authentication approach in production** — replace it with a real provider such as Supabase Auth before deploying with real user data.

---

## 8. Future Supabase Integration

The data model (`Complaint`, `User`) is already shaped to map cleanly onto relational tables:

- `users`
- `departments`
- `categories`
- `complaints`
- `complaint_timeline`
- `complaint_attachments`
- `notifications`
- `announcements`
- `feedback`

Suggested migration path:
1. Create the above tables in Supabase PostgreSQL, mirroring the fields already used in `src/data/*.js`.
2. Replace `src/utils/auth.js` with Supabase Auth (email/password or SSO).
3. Replace `src/utils/storage.js` reads/writes in `AppContext` with Supabase client queries (`select`/`insert`/`update`).
4. Use Supabase Storage for real file attachments instead of the mock file-name-only attachment field.
5. Keep the same context API surface (`addComplaint`, `assignComplaint`, etc.) so page components don't need to change.

---

## 9. Deployment

**Vercel**
```bash
npm run build
# then deploy the project folder with the Vercel CLI or dashboard (framework preset: Vite)
```

**GitHub Pages**
```bash
npm run build
# push the contents of dist/ to a gh-pages branch, or use a GitHub Action for Vite + Pages
```

---

## 10. Project Limitations

- Authentication is mock/local only — not secure for production use.
- File attachments store the file name only in this demo (no real upload/storage).
- Escalation is time-based on `submittedAt` vs. the configured escalation window; it is not a live cron job.
- Data does not sync across browsers/devices (localStorage is per-browser).

## 11. Future Enhancements

- Real backend (Supabase) integration per the migration path above
- Email/SMS notifications
- Bulk complaint actions and CSV export for admins
- Multi-language support
- Push notifications for status changes

---

Built as a portfolio-ready, final-year-project-style deliverable: suitable for demonstration, GitHub, and placement interviews.
