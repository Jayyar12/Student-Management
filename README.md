# Student Management System (SMS) 🎓

A modern, full-stack Student Management System built with **Laravel 12**, **Inertia.js**, and **React**. Designed for educational administrators to efficiently manage students, courses, subjects, and academic performance.

---

## ✨ Features

### 👨‍🎓 Student Management
* **Full CRUD**: Create, view, update, and archive student records.
* **Smart Search**: Instant server-side search by student name.
* **Advanced Filtering**: Filter students by assigned course.
* **Detailed Profiles**: View student information alongside their complete enrollment and grade history.

### 📚 Academic Control
* **Course Management**: Define academic programs (e.g., BSCS, BSIT).
* **Subject Catalog**: Manage subject codes and descriptive names.
* **Soft Deletes**: Safety-first architecture—records are archived, not permanently deleted, preserving historical integrity.

### 📝 Enrollment & Grading
* **Pivot Enrollment**: Seamlessly enroll students in multiple subjects.
* **Dynamic Grading**: Record and update numeric grades (0.00–100.00) with instant feedback.
* **Contextual Actions**: Manage enrollments directly from the student detail page.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Backend** | PHP 8.2+ / Laravel 12 |
| **Frontend** | React 18 / Inertia.js |
| **Styling** | Tailwind CSS |
| **Database** | MySQL |
| **Auth** | Laravel Sanctum (SPA Mode) |

---

## 🚀 Installation & Setup

### Prerequisites
* PHP 8.2+
* Composer
* Node.js & NPM
* MySQL

### 1. Clone & Install
```bash
git clone git@github.com:Jayyar12/Student-Management-System-SMS-.git
cd Student-Management-System-SMS-
composer install
npm install
```

### 2. Environment Configuration
```bash
cp .env.example .env
php artisan key:generate
```
*Configure your database settings in the `.env` file.*

### 3. Database Setup
```bash
php artisan migrate --seed
```

### 4. Compile Assets & Run
```bash
# In separate terminals
php artisan serve
npm run dev
```

---

## 📖 Key Workflows

### Enrolling a Student
1. Go to the **Students** page and find your student.
2. Click **View Details** to open their profile.
3. Click **"Enroll in Subject"** in the Subject Enrollments section.
4. Select a subject from the dropdown and click **Enroll**.

### Updating Grades
* From the student's detail page, find the subject in the table.
* Click **"Update Grade"**, enter the score, and save.

---
