<?php

namespace App\Http\Controllers;

use App\Models\Student;
use App\Models\Course;
use App\Models\Subject;
use App\Models\Enrollment;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard', [
            'stats' => [
                [
                    'name' => 'Total Students',
                    'stat' => Student::count(),
                ],
                [
                    'name' => 'Total Courses',
                    'stat' => Course::count(),
                ],
                [
                    'name' => 'Total Subjects',
                    'stat' => Subject::count(),
                ],
                [
                    'name' => 'Total Enrollments',
                    'stat' => Enrollment::count(),
                ],
            ]
        ]);
    }
}
