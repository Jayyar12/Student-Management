# Frontend UI & Components Implementation Plan

This plan outlines the creation of the frontend architecture using React, Inertia.js, and Tailwind CSS, satisfying Section 8 of the SRS. We will focus on a clean, modern aesthetic with rich typography, subtle animations, and premium styling.

## User Review Required
> [!IMPORTANT]
> The frontend relies heavily on modern aesthetic rules. Please review the proposed components and layout structure below to ensure they align with your visual expectations.

## Proposed Changes

### 1. Shared Layout Structure
We will modify the default Breeze layouts to build a robust sidebar-navigation system.

#### [MODIFY] `resources/js/Layouts/AuthenticatedLayout.jsx`
- Replace the top-navigation layout with a persistent **Left Sidebar** for navigation (Dashboard, Students, Courses, Subjects).
- Add a **Top Bar** for displaying the logged-in user and the logout button.
- Integrate a global `FlashMessage` toast notification system to display session messages dynamically.

### 2. Reusable UI Components
To ensure DRY principles, we will build standard, reusable components.

#### [NEW] `resources/js/Components/DataTable.jsx`
- A generic, reusable table component supporting headers, alternating row styling, hover states, empty states, and pagination controls.

#### [NEW] `resources/js/Components/Pagination.jsx`
- Renders the Inertia paginator links (Previous, Next, Numbered Pages) cleanly.

#### [NEW] `resources/js/Components/ConfirmDialog.jsx`
- A reusable modal wrapper for intercepting delete actions.

#### [NEW] `resources/js/Components/FlashMessage.jsx`
- A toast notification component (using React state and `framer-motion` or CSS transitions for micro-animations).

### 3. Page Components (Views)

#### [MODIFY] `resources/js/Pages/Dashboard.jsx`
- Build summary statistic cards (Total Students, Courses, Subjects, Enrollments). *Note: We will temporarily mock the counts or update the `DashboardController` to pass real stats.*

#### [NEW] `resources/js/Pages/Courses/Index.jsx`
- Implements the `DataTable` to list courses.
- Includes a Create/Edit Modal inline to handle the Form (reusing Breeze's Input and Error components).
- Displays inline Edit and Delete buttons.

#### [NEW] `resources/js/Pages/Subjects/Index.jsx`
- Similar to Courses, implementing the `DataTable` to list subject codes and names, along with Create/Edit modals.

#### [NEW] `resources/js/Pages/Students/Index.jsx`
- Implements the `DataTable` for the student list.
- Adds an active Search Bar and Course Filter dropdown.
- Links to the individual `Student Detail` page.

#### [NEW] `resources/js/Pages/Students/Show.jsx`
- The Detail page displaying student profile info.
- Includes the `Enrollments` table showing subjects and grades.
- Includes the "Add Enrollment" and "Edit Grade" forms.

## Verification Plan

### Automated Tests
- Build process: `npm run build` to ensure no React syntax errors.
- Visual check: Ensure terminal processes (`npm run dev`) complete compilation without warnings.

### Manual Verification
- We will click through all CRUD interfaces in the browser to ensure the state updates, modals open correctly, forms validate, and flash messages appear.
