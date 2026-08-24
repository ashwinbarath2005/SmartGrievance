import { daysAgo } from '../utils/dateUtils.js'

// Each raw complaint below carries just what varies; buildComplaint() fills in
// the rest (id, complaintId, timeline) so every record still matches the
// documented data model:
// { id, complaintId, studentId, studentName, title, description, category,
//   department, priority, status, anonymous, attachment, assignedTo,
//   assignedStaffName, submittedAt, updatedAt, resolvedAt, resolution,
//   feedback, timeline }

const STUDENTS = {
  1: { id: 'u-student-1', name: 'Aravind Kumar' },
  2: { id: 'u-student-2', name: 'Divya Priyadharshini' },
  3: { id: 'u-student-3', name: 'Karthik Raja' },
  4: { id: 'u-student-4', name: 'Meena Lakshmi' },
  5: { id: 'u-student-5', name: 'Rahul Sharma' },
  6: { id: 'u-student-6', name: 'Sowmiya Ganesh' },
  7: { id: 'u-student-7', name: 'Vignesh Babu' },
  8: { id: 'u-student-8', name: 'Anitha Rose' },
  9: { id: 'u-student-9', name: 'Praveen Dhanush' },
  10: { id: 'u-student-10', name: 'Harini Sundar' },
}

const STAFF = {
  1: { id: 'u-staff-1', name: 'Dr. Naveen Kumar', dept: 'dep-aids' },
  2: { id: 'u-staff-2', name: 'Prof. Lakshmi Narayanan', dept: 'dep-cse' },
  3: { id: 'u-staff-3', name: 'Prof. Suresh Babu', dept: 'dep-ece' },
  4: { id: 'u-staff-4', name: 'Dr. Kavitha Rangan', dept: 'dep-mech' },
  5: { id: 'u-staff-5', name: 'Prof. Arjun Menon', dept: 'dep-admin' },
  6: { id: 'u-staff-6', name: 'Dr. Priya Venkatesh', dept: 'dep-civil' },
}

function buildTimeline(def) {
  const t = []
  t.push({ status: 'Pending', actor: def.student.name, action: 'Complaint submitted', note: '', at: daysAgo(def.submitted) })
  if (def.reviewedAt !== undefined) {
    t.push({ status: 'Under Review', actor: 'Admin Office', action: 'Complaint reviewed and validated', note: '', at: daysAgo(def.reviewedAt) })
  }
  if (def.assignedAt !== undefined && def.staff) {
    t.push({ status: 'Assigned', actor: 'Admin Office', action: `Assigned to ${def.staff.name}`, note: '', at: daysAgo(def.assignedAt) })
  }
  if (def.inProgressAt !== undefined) {
    t.push({ status: 'In Progress', actor: def.staff?.name || 'Staff', action: 'Started working on the complaint', note: def.progressNote || '', at: daysAgo(def.inProgressAt) })
  }
  if (def.status === 'Resolved' && def.resolvedAt !== undefined) {
    t.push({ status: 'Resolved', actor: def.staff?.name || 'Staff', action: 'Marked as resolved', note: def.resolution || '', at: daysAgo(def.resolvedAt) })
  }
  if (def.status === 'Rejected' && def.resolvedAt !== undefined) {
    t.push({ status: 'Rejected', actor: def.staff?.name || 'Staff', action: 'Complaint rejected', note: def.resolution || '', at: daysAgo(def.resolvedAt) })
  }
  if (def.status === 'Escalated' && def.escalatedAt !== undefined) {
    t.push({ status: 'Escalated', actor: 'System', action: 'Auto-escalated after exceeding SLA', note: 'Pending for more than 7 days without resolution.', at: daysAgo(def.escalatedAt) })
  }
  return t
}

function buildComplaint(def, index) {
  const student = def.student
  const staff = def.staff || null
  const timeline = buildTimeline(def)
  const updatedAt = timeline[timeline.length - 1].at
  return {
    id: `c-${index + 1}`,
    complaintId: `GRV-2026-${String(index + 1).padStart(4, '0')}`,
    studentId: student.id,
    studentName: def.anonymous ? 'Anonymous' : student.name,
    title: def.title,
    description: def.description,
    category: def.category,
    department: def.department,
    priority: def.priority,
    status: def.status,
    anonymous: !!def.anonymous,
    attachment: def.attachment || null,
    assignedTo: staff ? staff.id : null,
    assignedStaffName: staff ? staff.name : null,
    submittedAt: daysAgo(def.submitted),
    updatedAt,
    resolvedAt: ['Resolved', 'Rejected'].includes(def.status) ? daysAgo(def.resolvedAt) : null,
    resolution: def.resolution || null,
    feedback: def.feedback || null,
    timeline,
  }
}

const RAW = [
  { student: STUDENTS[1], staff: STAFF[1], title: 'Wi-Fi unavailable in AI&DS lab 2', description: 'The Wi-Fi network has been down in AI&DS Lab 2 for the past three days, disrupting practical sessions and assignment submissions for the whole batch.', category: 'IT / Wi-Fi', department: 'dep-aids', priority: 'High', status: 'Resolved', submitted: 14, reviewedAt: 13, assignedAt: 12, inProgressAt: 11, resolvedAt: 9, resolution: 'Router replaced and access point firmware updated. Verified stable connection across the lab.', feedback: { rating: 5, comment: 'Fixed quickly, thank you!', at: daysAgo(8) } },
  { student: STUDENTS[2], staff: STAFF[2], title: 'Classroom projector not working in CS-204', description: 'The projector in room CS-204 flickers and shuts off after 10 minutes, making it hard to follow lecture slides.', category: 'Infrastructure', department: 'dep-cse', priority: 'Medium', status: 'In Progress', submitted: 5, reviewedAt: 4, assignedAt: 4, inProgressAt: 2, progressNote: 'Vendor inspection scheduled for the projector lamp and power unit.' },
  { student: STUDENTS[3], staff: STAFF[3], title: 'Lab computers not booting in ECE Lab 1', description: 'Four systems in ECE Lab 1 fail to boot past the BIOS screen, reducing available systems during practical hours.', category: 'Laboratory', department: 'dep-ece', priority: 'High', status: 'Assigned', submitted: 3, reviewedAt: 2, assignedAt: 1 },
  { student: STUDENTS[4], title: 'Hostel water supply irregular in Block C', description: 'Water supply in Hostel Block C has been irregular for the past week, often unavailable during morning hours.', category: 'Hostel', department: 'dep-admin', priority: 'Critical', status: 'Escalated', submitted: 10, reviewedAt: 9, escalatedAt: 2 },
  { student: STUDENTS[5], staff: STAFF[6], title: 'Waterlogging near Civil block entrance', description: 'Rainwater collects near the Civil block entrance and does not drain, making the walkway slippery and unsafe.', category: 'Infrastructure', department: 'dep-civil', priority: 'Medium', status: 'Resolved', submitted: 20, reviewedAt: 19, assignedAt: 18, inProgressAt: 15, resolvedAt: 12, resolution: 'Drainage cleared and a temporary slope added to redirect water flow.', feedback: { rating: 4, comment: 'Better now, hope it holds through monsoon.', at: daysAgo(11) } },
  { student: STUDENTS[6], staff: STAFF[5], title: 'Library book unavailability for EEE reference titles', description: 'Several prescribed reference books for EEE core subjects show as unavailable despite being listed in the catalogue.', category: 'Library', department: 'dep-eee', priority: 'Low', status: 'Pending', submitted: 1 },
  { student: STUDENTS[7], staff: STAFF[1], title: 'Canteen hygiene concern near the beverage counter', description: 'Standing water and food residue near the beverage counter in the main canteen has been noticed on multiple days this week.', category: 'Canteen', department: 'dep-admin', priority: 'High', status: 'Under Review', submitted: 2, reviewedAt: 1 },
  { student: STUDENTS[8], staff: STAFF[2], title: 'Exam timetable clash for elective subjects', description: 'Two elective subject exams have been scheduled in the same slot for third-year CSE students.', category: 'Examination', department: 'dep-cse', priority: 'Critical', status: 'In Progress', submitted: 4, reviewedAt: 3, assignedAt: 3, inProgressAt: 1, progressNote: 'Coordinating with the exam cell to reschedule one of the two papers.' },
  { student: STUDENTS[9], staff: STAFF[3], title: 'Bus timing mismatch on Route 7', description: 'College bus on Route 7 has been arriving 20–25 minutes later than the published timing for over a week.', category: 'Transport', department: 'dep-admin', priority: 'Medium', status: 'Pending', submitted: 1 },
  { student: STUDENTS[10], staff: STAFF[1], title: 'Classroom fan not working in AI&DS-105', description: 'Two of the four ceiling fans in AI&DS-105 are not working, making afternoon sessions uncomfortably warm.', category: 'Infrastructure', department: 'dep-aids', priority: 'Low', status: 'Resolved', submitted: 18, reviewedAt: 17, assignedAt: 16, inProgressAt: 14, resolvedAt: 13, resolution: 'Fan capacitors replaced and blades cleaned. Both fans tested working.', feedback: { rating: 5, comment: 'Quick turnaround, appreciated.', at: daysAgo(12) } },
  { student: STUDENTS[1], staff: STAFF[1], title: 'Scholarship amount not credited', description: 'The merit scholarship approved last semester has not yet reflected in the fee portal balance.', category: 'Fees', department: 'dep-admin', priority: 'High', status: 'Assigned', submitted: 6, reviewedAt: 5, assignedAt: 3 },
  { student: STUDENTS[2], title: 'Uncomfortable remark from a classmate during group project', description: 'Requesting a confidential review of a repeated uncomfortable remark made during group project discussions.', category: 'Harassment / Safety', department: 'dep-cse', priority: 'Critical', status: 'Under Review', submitted: 2, reviewedAt: 1, anonymous: true },
  { student: STUDENTS[3], staff: STAFF[3], title: 'Oscilloscope calibration issue in ECE Lab 3', description: 'Readings from two oscilloscopes in ECE Lab 3 appear inconsistent compared to the reference values in the manual.', category: 'Laboratory', department: 'dep-ece', priority: 'Medium', status: 'Resolved', submitted: 16, reviewedAt: 15, assignedAt: 14, inProgressAt: 12, resolvedAt: 10, resolution: 'Both units recalibrated by the vendor technician; readings verified against reference source.', feedback: { rating: 4, comment: 'Working fine now.', at: daysAgo(9) } },
  { student: STUDENTS[4], staff: STAFF[4], title: 'Workshop machine guard missing in MECH lab', description: 'The safety guard on lathe machine #4 in the mechanical workshop is missing, posing a safety risk during practicals.', category: 'Laboratory', department: 'dep-mech', priority: 'Critical', status: 'In Progress', submitted: 3, reviewedAt: 2, assignedAt: 2, inProgressAt: 1, progressNote: 'Machine cordoned off; replacement guard ordered from stores.' },
  { student: STUDENTS[5], staff: STAFF[6], title: 'Broken tiles on staircase near Civil block', description: 'Cracked and loose tiles on the second-floor staircase are a tripping hazard, especially during rain.', category: 'Infrastructure', department: 'dep-civil', priority: 'High', status: 'Escalated', submitted: 11, reviewedAt: 10, escalatedAt: 3 },
  { student: STUDENTS[6], title: 'Fee receipt not generated after online payment', description: 'Semester fee payment was deducted but no receipt was generated on the student portal.', category: 'Fees', department: 'dep-admin', priority: 'High', status: 'Pending', submitted: 1 },
  { student: STUDENTS[7], staff: STAFF[2], title: 'Attendance not updated for CSE elective', description: 'Attendance for the last two weeks of the open elective course has not been updated on the portal.', category: 'Academic', department: 'dep-cse', priority: 'Medium', status: 'Resolved', submitted: 15, reviewedAt: 14, assignedAt: 13, inProgressAt: 11, resolvedAt: 9, resolution: 'Attendance records corrected after verification with the faculty register.', feedback: { rating: 5, comment: 'Sorted out well.', at: daysAgo(8) } },
  { student: STUDENTS[8], staff: STAFF[5], title: 'Delay in ID card reissue', description: 'Applied for a duplicate ID card three weeks ago after loss; no update has been received since.', category: 'Other', department: 'dep-admin', priority: 'Low', status: 'Assigned', submitted: 7, reviewedAt: 6, assignedAt: 4 },
  { student: STUDENTS[9], staff: STAFF[3], title: 'Internet bandwidth throttling during peak hours', description: 'Wi-Fi speeds drop significantly across ECE block between 11 AM and 1 PM, affecting online lab submissions.', category: 'IT / Wi-Fi', department: 'dep-ece', priority: 'Medium', status: 'Under Review', submitted: 2, reviewedAt: 1 },
  { student: STUDENTS[10], staff: STAFF[1], title: 'Assignment marks not reflected in portal', description: 'Marks for the second internal assessment have not been updated even after the faculty confirmed evaluation is complete.', category: 'Academic', department: 'dep-aids', priority: 'Medium', status: 'In Progress', submitted: 4, reviewedAt: 3, assignedAt: 3, inProgressAt: 1, progressNote: 'Coordinating with the exam cell for the portal sync issue.' },
  { student: STUDENTS[1], title: 'Harassment complaint regarding a senior student', description: 'Filing a confidential complaint regarding repeated intimidation from a senior student near the hostel block.', category: 'Harassment / Safety', department: 'dep-admin', priority: 'Critical', status: 'Escalated', submitted: 9, reviewedAt: 8, escalatedAt: 1, anonymous: true },
  { student: STUDENTS[2], staff: STAFF[2], title: 'Software licenses expired in CSE programming lab', description: 'IDE licenses in the CSE programming lab expired, blocking students from compiling and running lab assignments.', category: 'Laboratory', department: 'dep-cse', priority: 'High', status: 'Resolved', submitted: 17, reviewedAt: 16, assignedAt: 15, inProgressAt: 13, resolvedAt: 11, resolution: 'Licenses renewed and pushed to all lab systems; verified with a sample compile run.', feedback: { rating: 5, comment: 'Lab is usable again, thanks.', at: daysAgo(10) } },
  { student: STUDENTS[3], staff: STAFF[3], title: 'Noise disturbance from nearby construction', description: 'Ongoing construction work near the ECE block is disrupting lecture audibility during morning sessions.', category: 'Infrastructure', department: 'dep-ece', priority: 'Low', status: 'Rejected', submitted: 12, reviewedAt: 11, resolvedAt: 8, resolution: 'Construction is being carried out by the college administration under an approved expansion plan; timing adjusted to afternoons where feasible.' },
  { student: STUDENTS[4], staff: STAFF[4], title: 'Faulty exhaust fan in MECH workshop', description: 'The exhaust fan in the welding section of the workshop is not functioning, causing smoke buildup.', category: 'Laboratory', department: 'dep-mech', priority: 'High', status: 'Assigned', submitted: 5, reviewedAt: 4, assignedAt: 2 },
  { student: STUDENTS[5], title: 'Request for ramp access near Civil block library', description: 'There is no ramp access near the Civil block library entrance, making it difficult for a student using a wheelchair.', category: 'Infrastructure', department: 'dep-civil', priority: 'High', status: 'Pending', submitted: 1 },
  { student: STUDENTS[6], staff: STAFF[5], title: 'Delayed refund for cancelled workshop registration', description: 'Registration fee for a cancelled technical workshop has not been refunded despite email confirmation.', category: 'Fees', department: 'dep-admin', priority: 'Medium', status: 'Resolved', submitted: 19, reviewedAt: 18, assignedAt: 17, inProgressAt: 15, resolvedAt: 12, resolution: 'Refund processed to the original payment method; confirmation shared with the student.', feedback: { rating: 4, comment: 'Took a while but resolved.', at: daysAgo(11) } },
  { student: STUDENTS[7], staff: STAFF[1], title: 'Faculty unavailability for AI&DS mentoring slot', description: 'Assigned faculty mentor has been unavailable for two consecutive scheduled mentoring sessions without prior notice.', category: 'Faculty', department: 'dep-aids', priority: 'Medium', status: 'Under Review', submitted: 3, reviewedAt: 2 },
  { student: STUDENTS[8], staff: STAFF[2], title: 'Incorrect internal marks entry', description: 'Internal assessment marks for a CSE core subject appear transposed with another student\u2019s marks on the portal.', category: 'Examination', department: 'dep-cse', priority: 'High', status: 'In Progress', submitted: 4, reviewedAt: 3, assignedAt: 3, inProgressAt: 1, progressNote: 'Cross-checking with the physical answer sheet and faculty mark sheet.' },
  { student: STUDENTS[9], staff: STAFF[3], title: 'Broken window latch in ECE seminar hall', description: 'A window latch in the ECE seminar hall is broken, causing it to bang shut in windy weather during sessions.', category: 'Infrastructure', department: 'dep-ece', priority: 'Low', status: 'Resolved', submitted: 13, reviewedAt: 12, assignedAt: 11, inProgressAt: 9, resolvedAt: 7, resolution: 'Latch replaced by campus maintenance team.', feedback: { rating: 5, comment: 'All good now.', at: daysAgo(6) } },
  { student: STUDENTS[10], staff: STAFF[4], title: 'Insufficient safety gear in MECH foundry lab', description: 'Only a few pairs of safety gloves and goggles are available for a batch of 30 students during foundry practicals.', category: 'Laboratory', department: 'dep-mech', priority: 'Critical', status: 'Escalated', submitted: 8, reviewedAt: 7, escalatedAt: 1 },
  { student: STUDENTS[1], staff: STAFF[6], title: 'Poor lighting in Civil block corridor', description: 'Several corridor lights on the ground floor of the Civil block remain switched off or flickering after dusk.', category: 'Infrastructure', department: 'dep-civil', priority: 'Medium', status: 'Pending', submitted: 1 },
  { student: STUDENTS[2], staff: STAFF[5], title: 'Placement drive registration portal error', description: 'The placement portal throws a validation error when submitting resumes for the upcoming drive, blocking registration.', category: 'Other', department: 'dep-admin', priority: 'High', status: 'Assigned', submitted: 2, reviewedAt: 1, assignedAt: 1 },
]

export const complaintsSeed = RAW.map(buildComplaint)
