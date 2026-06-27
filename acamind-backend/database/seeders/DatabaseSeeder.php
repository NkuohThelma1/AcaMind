<?php
namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Basic accounts
        User::updateOrCreate(
            ['email' => 'admin@acamind.com'],
            [
                'name' => 'Admin User',
                'student_id' => 'ADM001',
                'password' => Hash::make('password123'),
                'role' => 'admin',
            ]
        );

        User::updateOrCreate(
            ['email' => 'student@acamind.com'],
            [
                'name' => 'Test Student',
                'student_id' => 'STU001',
                'password' => Hash::make('password123'),
                'role' => 'student',
                'grade' => 'Form 5',
                'school' => 'Government Bilingual High School',
                'level' => 'O_LEVEL',
            ]
        );

        $this->call([
            SubjectSeeder::class,
            TopicSeeder::class,
        ]);
    }
}
