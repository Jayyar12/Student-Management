# Software Requirements Specification (SRS) v1.1
## Student Management System (SMS)

### 1. System Overview
A web-based Student Management System (SMS) for administrators to manage students, courses, subjects, enrollments, and grades. The system runs on localhost, is admin-facing only, and is built on a Laravel + Inertia.js + React monolithic architecture.

#### 1.1 Purpose
* Store and manage student records
* Manage courses and their subject offerings
* Track student enrollments in subjects
* Record and update academic grades
* Demonstrate proper relational database design and full CRUD operations

#### 1.2 Scope
* Admin-facing system only — no public-facing or student-facing access
* Deployed and tested on localhost
* Emphasis on functionality, clean code structure, and professional UI
* No external integrations in scope (e.g., payment, LMS, email)
* Academic terms/semesters are not tracked in this version (MVP scope)

---

### 2. Technology Stack

| Layer | Technology | Notes |
| :--- | :--- | :--- |
| **Backend** | PHP 8 / Laravel 12 | Eloquent ORM, route-model binding |
| **Auth** | Laravel Sanctum (SPA mode) | Session-based cookie auth for Inertia SPA |
| **Bridge** | Inertia.js | Server-side routing, client-side rendering |
| **Frontend** | React (via Inertia) | Component-based UI rendering |
| **Styling** | Tailwind CSS | Utility-first responsive design |
| **Database** | MySQL | Relational, with foreign key constraints |
| **Architecture** | Monolithic (Inertia) | Laravel handles routing and controllers |
| **Animation** | Framer Motion | High-performance React animation library |


**Note:** Sanctum is configured in SPA authentication mode using session cookies — not token-based API authentication. This is the recommended approach for Inertia.js applications.

---

### 3. Functional Requirements

#### 3.1 Authentication
* Admin login with email and password
* Admin logout
* All routes protected — unauthenticated users redirected to /login
* CSRF token validation on all state-changing requests

#### 3.2 Student Management
* Create a new student record (name, email, course assignment)
* View paginated list of all students with course information
* View individual student details including enrollments
* Update student details (name, email, course)
* Soft delete a student record (archived, not permanently removed)

#### 3.3 Course Management
* Create a new course (e.g., BSCS, BSIT)
* View list of all courses
* Update course name
* Soft delete a course (cannot delete if students are currently enrolled)

#### 3.4 Subject Management
* Create a subject with a code and descriptive name (e.g., CS101 — Introduction to Programming)
* View list of all subjects
* Update subject details
* Soft delete a subject

#### 3.5 Enrollment Management
* Assign a student to a subject, creating an enrollment record
* Record a numeric grade (0.00–100.00) (allows accurate GPA calculations and flexible logic) — see Section 6 for validation
* Edit an existing enrollment (grade update)
* Soft delete an enrollment
* View enrollments within the student detail page

#### 3.6 Search and Filtering
* Search students by name — server-side query, updates table without full page reload (Inertia)
* Filter student list by course — dropdown selector on Students page
* Display 'No results found' state when search returns no matches

#### 3.7 Pagination
* Paginate student list — default 12 records per page
* Navigation controls: Previous, Next, and numbered page links
* Preserve search/filter parameters across page navigation

#### 3.8 Validation
* All required fields validated on both client (React) and server (Laravel Form Request)
* Valid email format enforced
* Duplicate email prevention on create and update
* Grade value within allowed range
* Inline error messages displayed below relevant form fields
* Flash success notifications (toast/banner) on successful create, update, or delete

---

### 4. Non-Functional Requirements

#### 4.1 Performance
* Eager loading applied to all list queries to prevent N+1 problems (e.g., students with course and enrollments)
* Page load under 2 seconds for a standard dataset of up to 500 students, 20 courses, 50 subjects, and 2,000 enrollment records on localhost
* Database indexes on all frequently queried foreign key columns (course_id, student_id, subject_id)

#### 4.2 Usability
* Clean, consistent layout with sidebar navigation and top bar
* Responsive design supporting screen widths of 768px and above (tablet and desktop)
* Simple, predictable navigation — no more than 2 clicks to reach any primary function

#### 4.3 Reliability
* No broken routes — all defined routes must resolve to a valid controller action
* Proper HTTP error responses (404, 403, 422, 500) with user-friendly error pages
* All errors logged to Laravel's default log channel (storage/logs/laravel.log)

#### 4.4 Security
* CSRF protection enforced on all POST, PUT, PATCH, DELETE requests via Laravel middleware
* All routes behind auth middleware — unauthenticated requests redirected to login
* Server-side input validation on all form submissions
* No sensitive data (passwords, tokens) exposed in Inertia page props

#### 4.5 Maintainability
* Laravel Resource Controllers used for all CRUD modules
* Form Requests used for validation logic — not inline in controllers
* React components modular and reusable (e.g., shared Table, Modal, and Input components)
* Consistent naming conventions: snake_case for DB columns, camelCase for JS variables

---

### 5. Database Design

#### 5.1 Tables

**5.1.1 users (admins)**
| Column | Type | Constraints | Notes |
| :--- | :--- | :--- | :--- |
| id | BIGINT UNSIGNED | PK, auto-increment | |
| name | VARCHAR(255) | NOT NULL | |
| email | VARCHAR(255) | NOT NULL, UNIQUE | |
| password | VARCHAR(255) | NOT NULL | |
| remember_token | VARCHAR(100) | nullable | |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |

**5.1.2 courses**
| Column | Type | Constraints | Notes |
| :--- | :--- | :--- | :--- |
| id | BIGINT UNSIGNED | PK, auto-increment | |
| course_name | VARCHAR(150) | NOT NULL, UNIQUE | e.g., BSCS, BSIT |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |
| deleted_at | TIMESTAMP | nullable | SoftDeletes |



**5.1.3 students**
| Column | Type | Constraints | Notes |
| :--- | :--- | :--- | :--- |
| id | BIGINT UNSIGNED | PK, auto-increment | |
| name | VARCHAR(200) | NOT NULL | |
| email | VARCHAR(255) | NOT NULL, UNIQUE | |
| course_id | BIGINT UNSIGNED | FK -> courses.id | INDEX recommended |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |
| deleted_at | TIMESTAMP | nullable | SoftDeletes |



**5.1.4 subjects**
| Column | Type | Constraints | Notes |
| :--- | :--- | :--- | :--- |
| id | BIGINT UNSIGNED | PK, auto-increment | |
| code | VARCHAR(20) | NOT NULL, UNIQUE | e.g., CS101 |
| name | VARCHAR(200) | NOT NULL | e.g., Intro to Programming |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |
| deleted_at | TIMESTAMP | nullable | SoftDeletes |



**5.1.5 enrollments**
| Column | Type | Constraints | Notes |
| :--- | :--- | :--- | :--- |
| id | BIGINT UNSIGNED | PK, auto-increment | |
| student_id | BIGINT UNSIGNED | FK -> students.id | INDEX recommended |
| subject_id | BIGINT UNSIGNED | FK -> subjects.id | INDEX recommended |
| grade | DECIMAL(5,2) | nullable | 0.00–100.00; null = not yet graded |
| created_at | TIMESTAMP | nullable | |
| updated_at | TIMESTAMP | nullable | |
| deleted_at | TIMESTAMP | nullable | SoftDeletes |



#### 5.2 Relationships
| Model | Relationship | Target |
| :--- | :--- | :--- |
| Course | hasMany | Student |
| Student | belongsTo | Course |
| Student | hasMany | Enrollment |
| Subject | hasMany | Enrollment |
| Enrollment | belongsTo | Student |
| Enrollment | belongsTo | Subject |



#### 5.3 Soft Deletes
All tables include a deleted_at column managed by Laravel's SoftDeletes trait. Records are archived on delete — not permanently removed. This preserves referential integrity and grade history even after a student or subject is removed from active use.
*Note: The `CourseController@destroy` and `SubjectController@destroy` methods must include business logic to check for existing relationships (e.g., enrolled students) and prevent the soft delete if active child records exist.*

---

### 6. Validation Rules

| Module | Field | Rules | Notes |
| :--- | :--- | :--- | :--- |
| **Student** | name | required, string, max:200 | |
| | email | required, email, max:255 | unique:students,email,{id} on update |
| | course_id | required, exists:courses,id | |
| **Course** | course_name | required, string, max:150, unique | |
| **Subject** | code | required, string, max:20, unique | |
| | name | required, string, max:200 | |
| **Enrollment**| student_id | required, exists:students,id | |
| | subject_id | required, exists:subjects,id | Replaces free-text subject field |
| | grade | nullable, numeric, min:0, max:100 | null = not yet graded |

**Important:** Uniqueness on update uses the ignore rule to prevent false duplicate validation against the record's own current value. This applies to:
* Student Email: `unique:students,email,{$student->id}`
* Course Name: `unique:courses,course_name,{$course->id}`
* Subject Code: `unique:subjects,code,{$subject->id}`

---

### 7. API and Routing

#### 7.1 Route Definitions
| Method | URI | Controller@Action | Description |
| :--- | :--- | :--- | :--- |
| GET | /login | AuthController@showLogin | Show login form |
| POST | /login | AuthController@login | Authenticate admin |
| POST | /logout | AuthController@logout | End session |
| GET | /dashboard | DashboardController@index | Summary dashboard |
| GET/POST | /students | StudentController | Index + store |
| GET/PUT/DEL | /students/{student} | StudentController | Show, update, destroy |
| GET/POST | /courses | CourseController | Index + store |
| PUT/DEL | /courses/{course} | CourseController | Update, destroy |
| GET/POST | /subjects | SubjectController | Index + store |
| PUT/DEL | /subjects/{subject} | SubjectController | Update, destroy |
| POST | /enrollments | EnrollmentController@store | Create enrollment |
| PUT | /enrollments/{enrollment}| EnrollmentController@update| Update grade |
| DELETE | /enrollments/{enrollment}| EnrollmentController@destroy| Remove enrollment |

All routes except /login and /logout are wrapped in the auth middleware group. Enrollments are viewed within the student detail page — no standalone enrollment index route is needed.

---

### 8. User Interface Requirements

#### 8.1 Layout
* Persistent sidebar navigation on the left (Dashboard, Students, Courses, Subjects)
* Top bar displaying the logged-in admin name and a Logout button
* Main content area with page title, action buttons (e.g., Add Student), and data table

#### 8.2 Pages
| Page | Content |
| :--- | :--- |
| **Dashboard** | Summary cards: total students, total courses, total subjects, total enrollments |
| **Students** | Paginated student table with search, course filter, and Edit/Delete actions |
| **Student Detail**| Student info, assigned course, enrollment list with grades, Add Enrollment form |
| **Courses** | Course list table with inline Edit and Delete actions |
| **Subjects** | Subject list table with code, name, Edit and Delete actions |

#### 8.3 Forms
* Input fields with clear labels
* Inline error messages displayed directly below each invalid field
* Disabled submit button while a request is in progress (loading state)
* Flash success banner or toast notification after successful create, update, or delete
* Confirmation prompt before any delete action

#### 8.4 Tables
* Clearly labeled column headers
* Alternating row shading for readability
* Hover highlight on rows
* Edit and Delete action buttons per row
* Empty state message when no records exist

#### 8.5 Animations
* **Page Transitions**: Smooth fade and slide effects during route navigation using `AnimatePresence`.
* **Staggered Entry**: Dashboard cards and table rows appear with sequential delays for a premium feel.
* **Spring Physics**: Modals use organic spring-based scaling and translation (damping: 35, stiffness: 250).
* **Micro-interactions**: Subtle `whileHover` and `whileTap` scaling on all interactive buttons and navigation links.
* **Progress Indicators**: Flash messages include an animated progress bar synced with auto-dismissal.


---

### 9. System Feature Implementation

#### 9.1 Data Fetching
* Controllers eager-load related models to avoid N+1 queries
* Example: `Student::with(['course', 'enrollments.subject'])->paginate(15)`
* Data passed to React components via Inertia's share/render pipeline

#### 9.2 Example Data Flow
1. Admin navigates to `/students`
2. `StudentController@index` fetches paginated students with eager-loaded course data
3. Controller passes data to `Inertia::render('Students/Index', [...])`
4. React receives props and renders the student table
5. Admin submits search — Inertia router sends GET request with query params
6. Controller filters by name and re-renders the same component with updated data

#### 9.3 Shared React Components
* **DataTable** — reusable table with column config, pagination, and empty state
* **Modal** — reusable create/edit form container
* **InputField** — label + input + error message unit
* **ConfirmDialog** — delete confirmation prompt
* **FlashMessage** — success/error toast notification

#### 9.4 Styling
* Tailwind CSS utility classes throughout
* Light background on table headers, animated hover effect on rows
* Framer Motion integrated for all layout and component transitions
* Responsive breakpoints at md (768px) and lg (1024px)

