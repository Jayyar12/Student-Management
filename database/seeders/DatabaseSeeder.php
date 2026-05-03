<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@sms.test',
            'password' => bcrypt('password'),
        ]);

        $courses = ['BSCS', 'BSIT', 'BSCE', 'BSHM'];
        foreach ($courses as $c) {
            \App\Models\Course::create(['course_name' => $c]);
        }

        $subjects = [
            ['code' => 'CS101', 'name' => 'Intro to Computing'],
            ['code' => 'CS102', 'name' => 'Computer Programming 1'],
            ['code' => 'IT201', 'name' => 'Web Development'],
            ['code' => 'MATH1', 'name' => 'College Algebra'],
        ];
        foreach ($subjects as $s) {
            \App\Models\Subject::create($s);
        }
    }
}
