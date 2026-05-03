# Backend Architecture & Routing Implementation

This plan outlines the creation of the backend logic layer, focusing on robust Resource Controllers, strict Form Requests for validation, and proper routing, as defined in Sections 6 and 7 of the SRS.

## Proposed Changes

### 1. Form Requests (Validation Layer)
To adhere to the **SOLID** principles and keep controllers clean, we will extract all validation logic into dedicated Form Requests.

#### [NEW] Student Validation
- `StoreStudentRequest`: Validates `name` (required, max:200), `email` (required, unique:students), `course_id` (required, exists:courses).
- `UpdateStudentRequest`: Same as Store, but applies the `Rule::unique('students')->ignore($this->student)` constraint to the email.

#### [NEW] Course Validation
- `StoreCourseRequest`: Validates `course_name` (required, unique:courses, max:150).
- `UpdateCourseRequest`: Applies the ignore rule for `course_name`.

#### [NEW] Subject Validation
- `StoreSubjectRequest`: Validates `code` (required, unique, max:20) and `name` (required, max:200).
- `UpdateSubjectRequest`: Applies the ignore rule for `code`.

#### [NEW] Enrollment Validation
- `StoreEnrollmentRequest`: Validates `student_id` (required, exists), `subject_id` (required, exists).
- `UpdateEnrollmentRequest`: Validates `grade` (nullable, numeric, min:0, max:100).

### 2. Resource Controllers
We will generate controllers that map directly to your Inertia views and handle the business logic (including eager loading).

#### [NEW] `StudentController.php`
- `index`: Eager loads `course` and `enrollments`, supports search/filtering, and paginates. Returns `Students/Index` Inertia view.
- `store`, `update`: Handles persistence using the Form Requests.
- `show`: Eager loads enrollments, returns `Students/Show` Inertia view.
- `destroy`: Soft deletes the student.

#### [NEW] `CourseController.php`
- `index`: Paginates courses, returns `Courses/Index` Inertia view.
- `store`, `update`: Handles persistence.
- `destroy`: **Crucial Logic** - Checks if `$course->students()->exists()` before allowing deletion. Returns error if students exist.

#### [NEW] `SubjectController.php`
- `index`: Paginates subjects, returns `Subjects/Index` Inertia view.
- `store`, `update`: Handles persistence.
- `destroy`: **Crucial Logic** - Checks if `$subject->enrollments()->exists()` before allowing deletion.

#### [NEW] `EnrollmentController.php`
- Only implements `store`, `update`, and `destroy` (no index/show, as these are managed inside the Student Detail page).

### 3. Routes (`routes/web.php`)
#### [MODIFY] `routes/web.php`
- Register `Route::resource('students', StudentController::class);`
- Register `Route::resource('courses', CourseController::class)->except(['create', 'edit', 'show']);`
- Register `Route::resource('subjects', SubjectController::class)->except(['create', 'edit', 'show']);`
- Register `Route::resource('enrollments', EnrollmentController::class)->only(['store', 'update', 'destroy']);`
- Ensure all routes are wrapped in the `auth` and `verified` middleware group.

## Verification Plan

### Automated Tests
- We will run `php artisan route:list` to verify the routes match the SRS exactly.

### Manual Verification
- We will review the Form Request files to ensure the Unique constraints with ignore rules are perfectly structured.
