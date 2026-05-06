# Software Requirements Specification (SRS) v2.0
## Student Management System — Expanded Edition

---

## Table of Contents

1. System Overview
2. What Changed from v1.1
3. Technology Stack
4. User Roles and Permissions
5. Functional Requirements
   - 5.1 Authentication and Authorization
   - 5.2 Student Management
   - 5.3 Teacher Management
   - 5.4 Course and Program Management
   - 5.5 Subject Management
   - 5.6 Section Management
   - 5.7 Academic Term Management
   - 5.8 Enrollment Management
   - 5.9 Attendance Tracking
   - 5.10 Grading System
   - 5.11 Fee Management
   - 5.12 Document Generation
   - 5.13 Dashboard and Analytics
   - 5.14 Notification System
   - 5.15 Audit Log
   - 5.16 Search and Filtering
   - 5.17 Pagination
6. Non-Functional Requirements
7. Database Design
8. Validation Rules
9. API and Routing
10. User Interface Requirements
11. Business Logic Rules
12. Feature Implementation Notes

---

## 1. System Overview

The Student Management System v2.0 is a full-featured, web-based academic information platform built for higher education institutions. It expands the v1.1 MVP into a multi-role system that serves administrators, teachers, and students under one unified platform.

### 1.1 Purpose

- Manage the full student lifecycle from admission to graduation
- Support multi-role access for admins, teachers, and students
- Track academic terms, sections, attendance, and grades with full history
- Generate official academic documents
- Provide analytics and reporting for institutional decision-making
- Enforce academic policies through automated business logic

### 1.2 Scope

- Multi-role access: Admin, Teacher, Student
- Deployed on localhost with production-ready architecture
- Academic term and semester tracking included
- Section-based class management
- Attendance recording per class session
- Grade computation engine based on weighted components
- Fee management with payment tracking
- Document generation: transcripts, certificates of enrollment, grade reports
- Audit logging for all critical actions
- No external payment gateway integration in this version
- No LMS or third-party integrations in this version

---

## 2. What Changed from v1.1

| Area | v1.1 | v2.0 |
|------|-------|-------|
| User Roles | Admin only | Admin, Teacher, Student |
| Academic Terms | Not tracked | Full semester/term management |
| Sections | Not present | Students assigned to sections per subject |
| Attendance | Not present | Full attendance tracking per class session |
| Grading | Single numeric grade | Weighted component grading (quizzes, exams, projects) |
| Teachers | Not present | Teacher profiles assigned to subjects/sections |
| Fees | Not present | SOA generation, payment tracking, hold policies |
| Documents | Not present | Transcript, COE, grade report generation |
| Dashboard | Not present | Analytics with charts and summary cards |
| Notifications | Not present | In-app flash and persistent notification log |
| Audit Log | Not present | Full action log with user, timestamp, and change detail |
| Prerequisite Checking | Not present | Enforced on enrollment |
| GPA Computation | Not present | Auto-computed per term and cumulative |
| Academic Standing | Not present | Auto-flagged based on GPA thresholds |

---

## 3. Technology Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Backend | PHP 8.2 / Laravel 12 | Eloquent ORM, route-model binding, queues |
| Auth | Laravel Sanctum (SPA mode) | Session-based cookie auth; role-based middleware |
| Bridge | Inertia.js v2 | Server-side routing, client-side rendering |
| Frontend | React 18 (via Inertia) | Component-based UI rendering |
| Styling | Tailwind CSS v3 | Utility-first responsive design |
| Charts | Recharts | For analytics dashboard |
| Database | MySQL 8 | Relational, foreign key constraints, indexes |
| PDF Generation | DomPDF (Laravel wrapper) | For transcripts and COE |
| Job Queue | Laravel Queues (database driver) | For async notifications and report generation |
| Architecture | Monolithic (Inertia) | Laravel handles routing and controllers |
| Storage | Laravel Storage (local) | For uploaded documents and generated PDFs |

---

## 4. User Roles and Permissions

### 4.1 Role Definitions

| Role | Description |
|------|-------------|
| Admin | Full system access. Manages all records, users, and configurations. |
| Teacher | Manages attendance and grades for their assigned sections. |
| Student | Views own records: enrollments, grades, attendance, SOA, and documents. |

### 4.2 Permission Matrix

| Feature | Admin | Teacher | Student |
|---------|-------|---------|---------|
| Manage students | Full CRUD | None | Self view |
| Manage teachers | Full CRUD | None | None |
| Manage courses | Full CRUD | None | None |
| Manage subjects | Full CRUD | None | None |
| Manage sections | Full CRUD | View assigned | None |
| Manage academic terms | Full CRUD | View | View |
| Manage enrollments | Full CRUD | None | None |
| View enrollments | Yes | Assigned sections | Self only |
| Record attendance | Yes | Assigned sections | None |
| View attendance | Yes | Assigned sections | Self only |
| Input grades | Yes | Assigned sections | None |
| View grades | Yes | Assigned sections | Self only |
| Manage fees | Full CRUD | None | View self |
| Record payments | Yes | None | None |
| Generate documents | Yes | None | Request |
| View analytics | Full | Limited (own sections) | None |
| View audit log | Yes | None | None |

---

## 5. Functional Requirements

### 5.1 Authentication and Authorization

- Login with email and password for all roles
- Role-based redirects after login (Admin to dashboard, Teacher to section overview, Student to student portal)
- Logout terminates session and clears cookies
- All routes protected behind auth middleware
- Role middleware enforces route-level access control
- CSRF token validation on all state-changing requests
- Account lock after 5 consecutive failed login attempts (unlock by admin)
- Password reset via admin-generated reset link (no email integration; admin copies and sends manually)

### 5.2 Student Management

#### 5.2.1 Core Records
- Create a student record with: first name, last name, middle name, email, date of birth, gender, address, contact number, guardian name, guardian contact, course assignment, and year level
- Auto-generate a student number in format YYYY-XXXXX (year + 5-digit sequence)
- View paginated student list with course, year level, and academic standing
- View individual student profile with full enrollment history, attendance summary, grade history, and SOA
- Update student details
- Soft delete a student (archive); blocked if student has active enrollments in the current term

#### 5.2.2 Admission Status
- Each student record carries an admission status: Pending, Enrolled, On Leave, Graduated, Expelled
- Status transitions are logged in the audit trail
- Only Admin can change admission status

#### 5.2.3 Academic Standing
- System computes academic standing automatically after each term closes
- Standing values: Good Standing, Probation, Dismissed
- A student with a term GPA below the configured threshold (default: 2.0 on a 4.0 scale) is placed on Probation
- A student on Probation whose next term GPA is still below threshold is flagged as Dismissed (requires admin confirmation to enforce)
- Academic standing history is preserved per term

### 5.3 Teacher Management

- Create a teacher record with: first name, last name, email, contact number, department, and employee number
- View teacher list with assigned sections and subjects
- Update teacher details
- Soft delete a teacher; blocked if teacher has active section assignments in the current term
- A teacher account is linked to a users record with the Teacher role

### 5.4 Course and Program Management

- Create a course with: course code (e.g., BSCS), full course name (e.g., Bachelor of Science in Computer Science), total units required for graduation, and number of years
- View course list
- Update course details
- Soft delete a course; blocked if students are currently assigned to it
- Each course has a curriculum: a defined set of subjects per year level and semester
- Curriculum records specify: course, subject, year level, semester, and whether the subject is a prerequisite of another

#### 5.4.1 Curriculum Management
- Admin defines the curriculum per course
- Each curriculum entry links a course to a subject and specifies: year level (1-4), semester (1 or 2), and unit count
- Prerequisite chains are defined at the curriculum level
- Curriculum is versioned by school year (e.g., Curriculum 2024) so existing students are not affected by future curriculum changes

### 5.5 Subject Management

- Create a subject with: subject code, descriptive name, unit count, and lab/lecture type flag
- View subject list with unit count and type
- Update subject details
- Soft delete a subject; blocked if active section assignments exist for the current term
- Define prerequisite subjects per subject record

### 5.6 Section Management

A section is a specific class instance of a subject in a given academic term with a teacher assigned.

- Create a section with: subject, academic term, teacher, section code (e.g., BSCS-1A), room assignment, schedule (day, start time, end time), and student slot limit
- View sections per term with occupancy count
- Update section details
- Soft delete a section; blocked if students are enrolled in it
- Prevent scheduling conflicts: same teacher cannot be assigned to overlapping time slots in the same term
- Prevent room double-booking: same room cannot have overlapping time slots in the same term
- Enrollment into a section is blocked once the slot limit is reached

### 5.7 Academic Term Management

- Create an academic term with: school year (e.g., 2024-2025), semester (1st, 2nd, Summer), start date, end date, and enrollment start/end dates
- Only one term can be marked as Active at a time
- Closing a term triggers GPA computation and academic standing updates for all enrolled students
- Enrollment is only allowed within the term's enrollment window dates
- Grading submission deadline is set per term; late submissions require admin override

### 5.8 Enrollment Management

- Enroll a student into a section for the active term
- System checks before allowing enrollment:
  1. Student is in Good Standing or Probation (Dismissed students are blocked)
  2. Student has passed all prerequisite subjects (grade >= 75.00)
  3. No scheduling conflict with other enrolled sections for that student
  4. Section has available slots
  5. Student has no outstanding financial hold (unpaid balance from prior term)
  6. Enrollment falls within the active term's enrollment window
- Enroll multiple subjects in one session (batch enrollment form)
- Each enrollment record carries: student, section, term, and a status (Enrolled, Dropped, Completed, Failed)
- Drop an enrollment (soft delete) within the allowed drop period of the term
- View enrollment history per student across all terms

### 5.9 Attendance Tracking

- A teacher (or admin) creates attendance sessions tied to a specific section and date
- Each session records: date, session type (Lecture or Lab), and total minutes
- Per session, each enrolled student is marked: Present, Absent, Late, or Excused
- Excused absences require an attached document reference (file path stored in DB)
- Admin approves excused absence requests before the attendance record adjusts

#### 5.9.1 Attendance Computation
- System computes each student's attendance rate per section: (Present + Late + Excused) / Total Sessions
- Late attendance counts as 0.5 session toward attendance rate
- Students who fall below 80% attendance in any section are flagged as At Risk
- At Risk flag blocks a student from taking the final exam for that section (configurable threshold)
- Teachers see a per-student attendance summary on their section page

### 5.10 Grading System

#### 5.10.1 Grade Components
- Admin defines grade components per subject or per section: e.g., Quizzes (30%), Midterm Exam (30%), Final Exam (40%)
- Component weights must sum to 100%
- Teachers input raw scores per component per student
- System computes the final grade automatically based on component weights

#### 5.10.2 Grade Computation Formula
```
Final Grade = SUM(component_score * component_weight)
```
Example:
- Quizzes raw score: 85, weight: 30% — contribution: 25.50
- Midterm Exam raw score: 78, weight: 30% — contribution: 23.40
- Final Exam raw score: 90, weight: 40% — contribution: 36.00
- Final Grade: 84.90

#### 5.10.3 Grade Finalization
- Grades are in Draft status while teachers are still inputting
- Teacher submits grades per section before the submission deadline
- Admin reviews and finalizes grades (status: Finalized)
- Finalized grades are read-only; corrections require a Grade Amendment Request with a reason
- Admin approves or rejects Grade Amendment Requests
- All grade changes are logged in the audit trail

#### 5.10.4 GPA Computation
- GPA is computed per term after grades are finalized
- Each subject's grade is converted to a grade point value based on a configurable scale (e.g., 95-100 = 4.0, 90-94 = 3.5, etc.)
- Term GPA = SUM(grade_points * units) / SUM(units)
- Cumulative GPA = SUM(all term grade_points * units) / SUM(all units across all terms)

#### 5.10.5 Incomplete Grades
- A student who fails to complete requirements receives an INC (Incomplete) mark
- INC marks must be resolved within the resolution period (configurable per term)
- If not resolved, INC converts to the computed grade or a failing grade based on school policy (configurable)

### 5.11 Fee Management

- Admin generates a Statement of Account (SOA) for each student per term
- SOA line items include: tuition (per unit × rate), miscellaneous fees (fixed per term), and any penalty fees
- Tuition rate per unit is configurable per academic term and course
- Scholarships and discounts are applied as negative line items before total computation
- Each scholarship record links to a student and specifies: type, discount rate or fixed amount, and validity term

#### 5.11.1 Payment Recording
- Admin records payments against a student's SOA: payment date, amount, and reference number
- Partial payments are tracked; remaining balance is displayed
- Overpayments are flagged for review

#### 5.11.2 Hold Policy
- A student with an unpaid balance from a prior term gets a financial hold applied automatically when the new term enrollment window opens
- Financial hold blocks: enrollment in new sections, grade viewing in the student portal, and document requests
- Hold is lifted automatically when the balance reaches zero

#### 5.11.3 Late Payment Penalties
- A fixed penalty fee is added to the SOA automatically after the payment deadline
- Penalty configuration: fixed amount or percentage of remaining balance, applied once or daily (configurable)

### 5.12 Document Generation

All documents are generated as PDF files using DomPDF.

| Document | Trigger | Content |
|----------|---------|---------|
| Transcript of Records | Admin generates or student requests | Student info, all finalized grades per term, GPA per term, cumulative GPA |
| Certificate of Enrollment | Student requests | Student name, course, year level, active term enrollment |
| Grade Report | Admin or teacher generates per section | Section info, all students, grades per component, final grade |
| Statement of Account | Auto-generated per term | All fee line items, payments, and remaining balance |

- Documents are stored in storage/app/documents/{student_id}/
- A document request log tracks who requested, when, and the file path
- Generated documents carry the system name and a generation timestamp in the footer

### 5.13 Dashboard and Analytics

#### Admin Dashboard
- Summary cards: total active students, total teachers, total sections this term, total enrollments this term, total fee collection this term
- Bar chart: enrollment count per course
- Line chart: enrollment trend over the last 5 terms
- Pie chart: grade distribution (Passed vs Failed) for the current term
- Table: students flagged for academic probation this term
- Table: students with financial holds

#### Teacher Dashboard
- Summary cards: total sections assigned, total students across sections, attendance sessions recorded this week
- Per-section attendance rate summary
- Grade submission status per section (Draft or Submitted)

#### Student Portal Dashboard
- Current term enrollments with section schedule
- Attendance rate per enrolled section
- Latest grades per section (if finalized)
- Outstanding SOA balance

### 5.14 Notification System

- In-app flash notifications (toast) for all create, update, and delete operations
- Persistent notification log per user (bell icon in top bar)
- Notification triggers:
  - Student enrollment confirmed
  - Grade finalized for a section the student is enrolled in
  - Attendance flagged as At Risk
  - Financial hold applied or lifted
  - Grade Amendment Request status changed
  - Document request fulfilled
- Notifications are queued via Laravel Queues (database driver) and dispatched asynchronously
- Unread notification count displayed on the bell icon

### 5.15 Audit Log

- Every critical action is logged: who performed it, what record was affected, what changed, and when
- Logged actions: login, logout, create, update, delete, grade finalization, grade amendment, payment recording, hold application, document generation, and role changes
- Audit log is read-only; no user including Admin can delete audit records
- Admin views the audit log with filters: date range, user, action type, and affected model

### 5.16 Search and Filtering

- Students: search by name or student number; filter by course, year level, academic standing, and financial hold status
- Teachers: search by name or employee number; filter by department
- Sections: filter by term, subject, teacher, and room
- Enrollments: filter by term, section, and status (Enrolled, Dropped, Completed, Failed)
- Attendance: filter by section, date range, and attendance status
- All search and filter states preserved across pagination via Inertia's URL query parameters

### 5.17 Pagination

- Default 15 records per page for all list views
- Configurable per page (15, 30, 50) via dropdown
- Numbered pagination with Previous and Next controls
- All filter and search parameters preserved across page navigation

---

## 6. Non-Functional Requirements

### 6.1 Performance
- Eager loading on all list queries to prevent N+1 problems
- Database indexes on all foreign key columns and frequently filtered columns
- Page load under 2 seconds for up to 2,000 students, 100 sections, 50,000 enrollment records on localhost
- Heavy operations (PDF generation, bulk grade computation) dispatched to queues

### 6.2 Usability
- Role-specific navigation: each role sees only the menu items relevant to them
- Responsive design supporting 768px and above
- No more than 2 clicks to reach any primary function
- All tables include empty state messages and loading states

### 6.3 Reliability
- No broken routes; all routes resolve to a valid controller action
- Proper HTTP error responses: 404, 403, 422, 500 with user-friendly pages
- All errors logged to storage/logs/laravel.log
- Queue failures logged separately in the failed_jobs table

### 6.4 Security
- CSRF protection on all POST, PUT, PATCH, DELETE requests
- All routes behind auth middleware; role routes behind verified role middleware
- Server-side input validation on all form submissions
- No passwords or tokens exposed in Inertia page props
- File uploads validated by MIME type and size limit (max 5MB per file)
- Generated PDFs stored in non-public storage; served via authenticated controller action

### 6.5 Maintainability
- Laravel Resource Controllers for all CRUD modules
- Form Requests for all validation logic
- Service classes for complex business logic (GPA computation, grade finalization, SOA generation)
- React components modular and reusable
- Consistent naming: snake_case for DB columns, camelCase for JS variables, PascalCase for React components

---

## 7. Database Design

### 7.1 New and Modified Tables

**7.1.1 users**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| name | VARCHAR(255) | NOT NULL | |
| email | VARCHAR(255) | NOT NULL, UNIQUE | |
| password | VARCHAR(255) | NOT NULL | |
| role | ENUM | NOT NULL | admin, teacher, student |
| is_locked | BOOLEAN | DEFAULT false | Locked after 5 failed logins |
| failed_login_count | TINYINT | DEFAULT 0 | |
| remember_token | VARCHAR(100) | nullable | |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |
| deleted_at | TIMESTAMP | nullable | SoftDeletes |

**7.1.2 students**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| user_id | BIGINT UNSIGNED | FK -> users.id | nullable; links to student portal login |
| student_number | VARCHAR(20) | NOT NULL, UNIQUE | Auto-generated YYYY-XXXXX |
| first_name | VARCHAR(100) | NOT NULL | |
| last_name | VARCHAR(100) | NOT NULL | |
| middle_name | VARCHAR(100) | nullable | |
| email | VARCHAR(255) | NOT NULL, UNIQUE | |
| date_of_birth | DATE | NOT NULL | |
| gender | ENUM | NOT NULL | Male, Female, Other |
| address | TEXT | nullable | |
| contact_number | VARCHAR(20) | nullable | |
| guardian_name | VARCHAR(200) | nullable | |
| guardian_contact | VARCHAR(20) | nullable | |
| course_id | BIGINT UNSIGNED | FK -> courses.id | INDEX |
| year_level | TINYINT | NOT NULL | 1-4 |
| admission_status | ENUM | NOT NULL | Pending, Enrolled, On Leave, Graduated, Expelled |
| academic_standing | ENUM | NOT NULL, DEFAULT 'Good Standing' | Good Standing, Probation, Dismissed |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |
| deleted_at | TIMESTAMP | nullable | SoftDeletes |

**7.1.3 teachers**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| user_id | BIGINT UNSIGNED | FK -> users.id | |
| employee_number | VARCHAR(30) | NOT NULL, UNIQUE | |
| first_name | VARCHAR(100) | NOT NULL | |
| last_name | VARCHAR(100) | NOT NULL | |
| middle_name | VARCHAR(100) | nullable | |
| email | VARCHAR(255) | NOT NULL, UNIQUE | |
| contact_number | VARCHAR(20) | nullable | |
| department | VARCHAR(150) | nullable | |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |
| deleted_at | TIMESTAMP | nullable | SoftDeletes |

**7.1.4 courses**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| course_code | VARCHAR(20) | NOT NULL, UNIQUE | e.g., BSCS |
| course_name | VARCHAR(150) | NOT NULL, UNIQUE | |
| total_units | SMALLINT | NOT NULL | Required units for graduation |
| years_to_complete | TINYINT | NOT NULL | |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |
| deleted_at | TIMESTAMP | nullable | SoftDeletes |

**7.1.5 subjects**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| code | VARCHAR(20) | NOT NULL, UNIQUE | |
| name | VARCHAR(200) | NOT NULL | |
| units | TINYINT | NOT NULL | |
| type | ENUM | NOT NULL, DEFAULT 'Lecture' | Lecture, Lab |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |
| deleted_at | TIMESTAMP | nullable | SoftDeletes |

**7.1.6 subject_prerequisites**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| subject_id | BIGINT UNSIGNED | FK -> subjects.id | The subject requiring a prerequisite |
| prerequisite_subject_id | BIGINT UNSIGNED | FK -> subjects.id | The required subject |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.7 academic_terms**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| school_year | VARCHAR(20) | NOT NULL | e.g., 2024-2025 |
| semester | ENUM | NOT NULL | 1st, 2nd, Summer |
| start_date | DATE | NOT NULL | |
| end_date | DATE | NOT NULL | |
| enrollment_start | DATE | NOT NULL | |
| enrollment_end | DATE | NOT NULL | |
| grading_deadline | DATE | NOT NULL | |
| is_active | BOOLEAN | NOT NULL, DEFAULT false | Only one active at a time |
| status | ENUM | NOT NULL, DEFAULT 'Upcoming' | Upcoming, Active, Closed |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.8 curriculum**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| course_id | BIGINT UNSIGNED | FK -> courses.id | INDEX |
| subject_id | BIGINT UNSIGNED | FK -> subjects.id | INDEX |
| year_level | TINYINT | NOT NULL | 1-4 |
| semester | ENUM | NOT NULL | 1st, 2nd, Summer |
| curriculum_year | YEAR | NOT NULL | e.g., 2024 |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.9 sections**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| section_code | VARCHAR(30) | NOT NULL | e.g., BSCS-1A |
| subject_id | BIGINT UNSIGNED | FK -> subjects.id | INDEX |
| teacher_id | BIGINT UNSIGNED | FK -> teachers.id | INDEX |
| term_id | BIGINT UNSIGNED | FK -> academic_terms.id | INDEX |
| room | VARCHAR(50) | nullable | |
| schedule_day | VARCHAR(50) | NOT NULL | e.g., MWF |
| schedule_start | TIME | NOT NULL | |
| schedule_end | TIME | NOT NULL | |
| slot_limit | SMALLINT | NOT NULL | |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |
| deleted_at | TIMESTAMP | nullable | SoftDeletes |

**7.1.10 enrollments**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| student_id | BIGINT UNSIGNED | FK -> students.id | INDEX |
| section_id | BIGINT UNSIGNED | FK -> sections.id | INDEX |
| term_id | BIGINT UNSIGNED | FK -> academic_terms.id | INDEX |
| status | ENUM | NOT NULL, DEFAULT 'Enrolled' | Enrolled, Dropped, Completed, Failed |
| final_grade | DECIMAL(5,2) | nullable | Computed from grade components |
| grade_status | ENUM | NOT NULL, DEFAULT 'Pending' | Pending, Draft, Submitted, Finalized, INC |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |
| deleted_at | TIMESTAMP | nullable | SoftDeletes |

**7.1.11 grade_components**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| section_id | BIGINT UNSIGNED | FK -> sections.id | INDEX |
| name | VARCHAR(100) | NOT NULL | e.g., Quizzes, Midterm Exam |
| weight | DECIMAL(5,2) | NOT NULL | Percentage; all weights per section must sum to 100 |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.12 student_grades**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| enrollment_id | BIGINT UNSIGNED | FK -> enrollments.id | INDEX |
| grade_component_id | BIGINT UNSIGNED | FK -> grade_components.id | INDEX |
| raw_score | DECIMAL(5,2) | nullable | 0.00-100.00 |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.13 grade_amendment_requests**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| enrollment_id | BIGINT UNSIGNED | FK -> enrollments.id | INDEX |
| requested_by | BIGINT UNSIGNED | FK -> users.id | Teacher who requested |
| old_grade | DECIMAL(5,2) | NOT NULL | |
| new_grade | DECIMAL(5,2) | NOT NULL | |
| reason | TEXT | NOT NULL | |
| status | ENUM | NOT NULL, DEFAULT 'Pending' | Pending, Approved, Rejected |
| reviewed_by | BIGINT UNSIGNED | FK -> users.id, nullable | Admin who reviewed |
| reviewed_at | TIMESTAMP | nullable | |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.14 attendance_sessions**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| section_id | BIGINT UNSIGNED | FK -> sections.id | INDEX |
| session_date | DATE | NOT NULL | |
| session_type | ENUM | NOT NULL | Lecture, Lab |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.15 attendance_records**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| attendance_session_id | BIGINT UNSIGNED | FK -> attendance_sessions.id | INDEX |
| enrollment_id | BIGINT UNSIGNED | FK -> enrollments.id | INDEX |
| status | ENUM | NOT NULL | Present, Absent, Late, Excused |
| excuse_document | VARCHAR(255) | nullable | File path |
| excuse_approved | BOOLEAN | DEFAULT false | |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.16 fees**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| student_id | BIGINT UNSIGNED | FK -> students.id | INDEX |
| term_id | BIGINT UNSIGNED | FK -> academic_terms.id | INDEX |
| description | VARCHAR(200) | NOT NULL | |
| amount | DECIMAL(10,2) | NOT NULL | Positive = charge, Negative = discount/scholarship |
| fee_type | ENUM | NOT NULL | Tuition, Miscellaneous, Penalty, Scholarship, Discount |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.17 payments**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| student_id | BIGINT UNSIGNED | FK -> students.id | INDEX |
| term_id | BIGINT UNSIGNED | FK -> academic_terms.id | INDEX |
| amount | DECIMAL(10,2) | NOT NULL | |
| payment_date | DATE | NOT NULL | |
| reference_number | VARCHAR(100) | nullable | |
| recorded_by | BIGINT UNSIGNED | FK -> users.id | Admin who recorded |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.18 financial_holds**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| student_id | BIGINT UNSIGNED | FK -> students.id | INDEX |
| term_id | BIGINT UNSIGNED | FK -> academic_terms.id | |
| reason | TEXT | NOT NULL | |
| is_active | BOOLEAN | NOT NULL, DEFAULT true | |
| lifted_at | TIMESTAMP | nullable | |
| lifted_by | BIGINT UNSIGNED | FK -> users.id, nullable | |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.19 document_requests**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| student_id | BIGINT UNSIGNED | FK -> students.id | INDEX |
| requested_by | BIGINT UNSIGNED | FK -> users.id | |
| document_type | ENUM | NOT NULL | Transcript, COE, Grade Report, SOA |
| status | ENUM | NOT NULL, DEFAULT 'Pending' | Pending, Generated, Failed |
| file_path | VARCHAR(255) | nullable | |
| generated_at | TIMESTAMP | nullable | |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.20 notifications**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| user_id | BIGINT UNSIGNED | FK -> users.id | INDEX |
| message | TEXT | NOT NULL | |
| type | VARCHAR(50) | NOT NULL | enrollment, grade, attendance, finance, etc. |
| is_read | BOOLEAN | NOT NULL, DEFAULT false | |
| read_at | TIMESTAMP | nullable | |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**7.1.21 audit_logs**
| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | BIGINT UNSIGNED | PK, auto-increment | |
| user_id | BIGINT UNSIGNED | FK -> users.id | Who performed the action |
| action | VARCHAR(50) | NOT NULL | create, update, delete, login, etc. |
| model_type | VARCHAR(100) | nullable | Affected model class name |
| model_id | BIGINT UNSIGNED | nullable | Affected record ID |
| old_values | JSON | nullable | Snapshot before change |
| new_values | JSON | nullable | Snapshot after change |
| ip_address | VARCHAR(45) | nullable | |
| created_at | TIMESTAMP | nullable | |

### 7.2 Relationships Summary

| Model | Relationship | Target |
|-------|-------------|--------|
| User | hasOne | Student (if role=student) |
| User | hasOne | Teacher (if role=teacher) |
| Course | hasMany | Student |
| Course | hasMany | Curriculum |
| Student | belongsTo | Course |
| Student | hasMany | Enrollment |
| Student | hasMany | Fee |
| Student | hasMany | Payment |
| Student | hasOne | FinancialHold (active) |
| Teacher | hasMany | Section |
| Subject | hasMany | Section |
| Subject | belongsToMany | Subject (prerequisites) |
| AcademicTerm | hasMany | Section |
| AcademicTerm | hasMany | Enrollment |
| Section | belongsTo | Subject |
| Section | belongsTo | Teacher |
| Section | belongsTo | AcademicTerm |
| Section | hasMany | Enrollment |
| Section | hasMany | GradeComponent |
| Section | hasMany | AttendanceSession |
| Enrollment | belongsTo | Student |
| Enrollment | belongsTo | Section |
| Enrollment | hasMany | StudentGrade |
| Enrollment | hasMany | AttendanceRecord |
| AttendanceSession | hasMany | AttendanceRecord |
| GradeComponent | hasMany | StudentGrade |

---

## 8. Validation Rules

| Module | Field | Rules | Notes |
|--------|-------|-------|-------|
| Student | first_name | required, string, max:100 | |
| | last_name | required, string, max:100 | |
| | email | required, email, max:255, unique ignore self | |
| | student_number | auto-generated, not user input | |
| | date_of_birth | required, date, before:today | |
| | gender | required, in:Male,Female,Other | |
| | course_id | required, exists:courses,id | |
| | year_level | required, integer, min:1, max:4 | |
| Teacher | first_name | required, string, max:100 | |
| | last_name | required, string, max:100 | |
| | email | required, email, max:255, unique ignore self | |
| | employee_number | required, string, max:30, unique ignore self | |
| | department | nullable, string, max:150 | |
| Course | course_code | required, string, max:20, unique ignore self | |
| | course_name | required, string, max:150, unique ignore self | |
| | total_units | required, integer, min:1 | |
| | years_to_complete | required, integer, min:1, max:6 | |
| Subject | code | required, string, max:20, unique ignore self | |
| | name | required, string, max:200 | |
| | units | required, integer, min:1, max:6 | |
| | type | required, in:Lecture,Lab | |
| Academic Term | school_year | required, string, regex:/^\d{4}-\d{4}$/ | |
| | semester | required, in:1st,2nd,Summer | |
| | start_date | required, date | |
| | end_date | required, date, after:start_date | |
| | enrollment_start | required, date | |
| | enrollment_end | required, date, after:enrollment_start | |
| | grading_deadline | required, date, before:end_date | |
| Section | section_code | required, string, max:30 | |
| | subject_id | required, exists:subjects,id | |
| | teacher_id | required, exists:teachers,id | |
| | term_id | required, exists:academic_terms,id | |
| | schedule_day | required, string, max:50 | |
| | schedule_start | required, date_format:H:i | |
| | schedule_end | required, date_format:H:i, after:schedule_start | |
| | slot_limit | required, integer, min:1, max:200 | |
| Enrollment | student_id | required, exists:students,id | |
| | section_id | required, exists:sections,id | |
| Grade Component | name | required, string, max:100 | |
| | weight | required, numeric, min:0.01, max:100 | All component weights per section must sum to 100 |
| Student Grade | raw_score | nullable, numeric, min:0, max:100 | |
| Fee | description | required, string, max:200 | |
| | amount | required, numeric | |
| | fee_type | required, in:Tuition,Miscellaneous,Penalty,Scholarship,Discount | |
| Payment | amount | required, numeric, min:0.01 | |
| | payment_date | required, date | |
| | reference_number | nullable, string, max:100 | |

---

## 9. API and Routing

### 9.1 Route Groups

```
Auth Routes (guest only)
  GET  /login
  POST /login
  POST /logout

Admin Routes (auth + role:admin)
  GET/POST     /dashboard
  GET/POST     /students
  GET/PUT/DEL  /students/{student}
  GET/POST     /teachers
  GET/PUT/DEL  /teachers/{teacher}
  GET/POST     /courses
  PUT/DEL      /courses/{course}
  GET/POST     /subjects
  PUT/DEL      /subjects/{subject}
  GET/POST     /terms
  GET/PUT      /terms/{term}
  POST         /terms/{term}/close
  GET/POST     /sections
  GET/PUT/DEL  /sections/{section}
  GET/POST     /enrollments
  PUT/DEL      /enrollments/{enrollment}
  GET/POST     /sections/{section}/attendance
  GET/PUT/DEL  /attendance/{session}
  GET/POST     /sections/{section}/grade-components
  PUT/DEL      /grade-components/{component}
  PUT          /student-grades/{grade}
  POST         /sections/{section}/submit-grades
  POST         /sections/{section}/finalize-grades
  GET          /grade-amendments
  PUT          /grade-amendments/{amendment}
  GET/POST     /fees/{student}
  GET/POST     /payments/{student}
  GET          /documents
  POST         /documents/generate
  GET          /documents/{request}/download
  GET          /audit-logs
  GET          /analytics

Teacher Routes (auth + role:teacher)
  GET          /teacher/dashboard
  GET          /teacher/sections
  GET          /teacher/sections/{section}
  GET/POST     /teacher/sections/{section}/attendance
  PUT          /teacher/attendance/{session}
  PUT          /teacher/student-grades/{grade}
  POST         /teacher/sections/{section}/submit-grades

Student Routes (auth + role:student)
  GET          /portal/dashboard
  GET          /portal/enrollments
  GET          /portal/grades
  GET          /portal/attendance
  GET          /portal/soa
  POST         /portal/documents/request
  GET          /portal/notifications
```

---

## 10. User Interface Requirements

### 10.1 Layout per Role

| Role | Layout |
|------|--------|
| Admin | Persistent left sidebar (full nav), top bar with admin name and logout |
| Teacher | Condensed left sidebar (sections only), top bar with name and logout |
| Student | Top navigation bar with tabs (Dashboard, Enrollments, Grades, Attendance, SOA, Documents) |

### 10.2 Admin Pages

| Page | Content |
|------|---------|
| Dashboard | Summary cards, charts (enrollment trends, grade distribution), flagged students table |
| Students | Paginated table with search, multi-filter, Edit/Delete actions, export button |
| Student Detail | Profile, enrollment history per term, SOA summary, attendance summary, document history |
| Teachers | Teacher list with section count, Edit/Delete |
| Teacher Detail | Profile, assigned sections per term |
| Courses | Course list with student count, curriculum link |
| Curriculum | Subject grid per year level and semester |
| Subjects | Subject list with prerequisites |
| Academic Terms | Term list, active indicator, Close Term action |
| Sections | Section list per term, teacher, room, schedule, occupancy |
| Section Detail | Enrolled students, grade component setup, grade entry table, attendance sessions |
| Enrollment | Batch enrollment form with prerequisite and conflict checks displayed inline |
| Attendance | Session list per section, per-student attendance entry grid |
| Grading | Component setup, raw score entry, computed grade display, submit/finalize actions |
| Grade Amendments | Pending request list, approve/reject actions |
| Fees | SOA per student per term with line items |
| Payments | Payment history per student, record payment form |
| Financial Holds | Active holds list, lift hold action |
| Documents | Document request log, generate document actions |
| Audit Log | Filterable full action log table |
| Analytics | Charts and summary stats with term filter |

### 10.3 Teacher Pages

| Page | Content |
|------|---------|
| Dashboard | Section cards with attendance and grade submission status |
| Section Detail | Student roster, attendance entry, grade entry, submission action |

### 10.4 Student Portal Pages

| Page | Content |
|------|---------|
| Dashboard | Active enrollments, attendance rates, SOA balance, notification feed |
| Enrollments | Subject list per term with section and schedule |
| Grades | Grade per component and final grade per subject per term, GPA summary |
| Attendance | Per-subject attendance record with session details |
| SOA | Itemized fees, payments, and remaining balance per term |
| Documents | Document request form and request history |

### 10.5 Shared UI Patterns

- Confirmation dialog before any delete or destructive action
- Inline field-level validation error messages
- Disabled submit button during request processing
- Flash success and error toast notifications
- Empty state illustrations for tables with no records
- Loading skeletons for async data loads
- Breadcrumb navigation on detail pages
- Pagination with page size selector on all list pages

---

## 11. Business Logic Rules

### 11.1 Enrollment Rules
1. Enrollment is blocked outside the active term's enrollment window
2. Enrollment is blocked for Dismissed students
3. Enrollment is blocked for students with an active financial hold
4. Enrollment is blocked if any prerequisite subject has not been passed (final_grade >= 75.00 and status = Completed)
5. Enrollment is blocked if a scheduling conflict exists with another enrolled section in the same term
6. Enrollment is blocked if the section slot limit has been reached
7. A student cannot enroll in the same subject twice in the same term

### 11.2 Grading Rules
1. Teachers can only enter grades for sections assigned to them
2. Grade submission is blocked after the grading deadline unless admin overrides
3. Once finalized, grades are read-only
4. Grade corrections require a Grade Amendment Request reviewed by admin
5. INC marks auto-convert to a failing grade (configurable) if not resolved within the resolution period
6. GPA is recomputed when grades are finalized or when an amendment is approved

### 11.3 Attendance Rules
1. Attendance sessions cannot be created for dates outside the term's start and end dates
2. A student must have at least 80% attendance rate to be cleared for the final exam (configurable threshold)
3. An Excused status adjusts the attendance rate only after admin approval of the excuse document
4. Late attendance counts as 0.5 session for attendance rate computation

### 11.4 Fee and Payment Rules
1. SOA is auto-generated when a student is enrolled in the first section of a term
2. Penalty fees are applied automatically after the payment deadline (scheduled daily job)
3. A financial hold is applied automatically when the enrollment window opens for the next term if the prior term has an outstanding balance
4. A financial hold is lifted automatically when the balance reaches zero after payment recording
5. A hold blocks: new enrollment, grade viewing in the student portal, and document requests

### 11.5 Soft Delete Rules
1. A course cannot be soft-deleted if students are assigned to it
2. A subject cannot be soft-deleted if active section assignments exist in the current term
3. A section cannot be soft-deleted if students are enrolled in it
4. A teacher cannot be soft-deleted if they have active section assignments in the current term
5. A student cannot be soft-deleted if they have active enrollments in the current term

### 11.6 Academic Standing Rules
1. Academic standing is recomputed automatically when a term is closed
2. A student with a term GPA below the configured threshold is set to Probation
3. A student on Probation whose next term GPA is still below threshold is flagged for Dismissal (admin confirms)
4. A student with a cumulative GPA meeting the graduation threshold and all required units completed is eligible for graduation audit

### 11.7 Document Generation Rules
1. Transcripts are only generated for grades with status = Finalized
2. COE is only generated for students with status = Enrolled and at least one active enrollment in the current term
3. Students with an active financial hold cannot request documents via the portal
4. All generated documents are stored and linked to the document request record

---

## 12. Feature Implementation Notes

### 12.1 Service Classes
Separate business logic from controllers using service classes:

| Service | Responsibility |
|---------|---------------|
| EnrollmentService | Prerequisite check, conflict check, slot check, hold check |
| GradeService | Grade computation, GPA computation, INC resolution |
| AttendanceService | Attendance rate computation, At Risk flagging |
| FeeService | SOA generation, penalty application, hold management |
| DocumentService | PDF generation, storage, request fulfillment |
| AcademicTermService | Term activation, term closure, standing recomputation |
| NotificationService | Queue-based notification dispatch |
| AuditService | Action logging with before/after snapshots |

### 12.2 Eager Loading Reference

```php
// Student list with course and active hold
Student::with(['course', 'financialHolds' => fn($q) => $q->active()])->paginate(15);

// Section detail with enrollments, grades, and attendance
Section::with([
    'subject',
    'teacher',
    'term',
    'gradeComponents',
    'enrollments.student',
    'enrollments.studentGrades',
    'attendanceSessions.attendanceRecords'
])->findOrFail($id);

// Student detail with full academic history
Student::with([
    'course',
    'enrollments.section.subject',
    'enrollments.section.term',
    'enrollments.studentGrades.gradeComponent',
    'enrollments.attendanceRecords.attendanceSession'
])->findOrFail($id);
```

### 12.3 Scheduled Jobs

| Job | Schedule | Action |
|-----|----------|--------|
| ApplyPenaltyFees | Daily | Check payment deadlines; apply penalty fees to overdue SOAs |
| ApplyFinancialHolds | Daily at enrollment window open | Apply holds to students with prior term balances |
| ResolveIncompleteGrades | Daily | Convert expired INC grades to failing grades |

### 12.4 Queue Jobs

| Job | Trigger |
|-----|---------|
| SendEnrollmentNotification | Enrollment created |
| SendGradeNotification | Grade finalized |
| SendAttendanceWarning | Student falls below 80% attendance |
| SendHoldNotification | Financial hold applied or lifted |
| GenerateDocument | Document request created |

### 12.5 Shared React Components (Expanded)

| Component | Purpose |
|-----------|---------|
| DataTable | Reusable table with column config, pagination, and empty state |
| Modal | Create/edit form container |
| InputField | Label + input + error unit |
| SelectField | Label + select dropdown + error unit |
| ConfirmDialog | Delete or destructive action confirmation |
| FlashMessage | Toast notification |
| StatCard | Summary card with icon, value, and label |
| LineChart | Recharts line chart wrapper |
| BarChart | Recharts bar chart wrapper |
| PieChart | Recharts pie chart wrapper |
| AttendanceGrid | Per-student per-session attendance entry grid |
| GradeEntryTable | Per-student per-component grade entry table |
| SOATable | Itemized fee and payment table |
| Timeline | Enrollment history timeline |
| Badge | Status badge with color variants |
| Breadcrumb | Page breadcrumb trail |
| Pagination | Page navigation with size selector |
| Skeleton | Loading placeholder for async views |
| EmptyState | Illustration and message for empty tables |
| NotificationBell | Bell icon with unread count and dropdown |

---

*SRS v2.0 — Student Management System Expanded Edition*
*Document generated for development planning purposes.*
