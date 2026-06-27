<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name', 'email', 'student_id', 'password', 'role',
        'phone', 'school', 'grade', 'level', 'bio', 'avatar', 'is_active',
    ];

    protected $hidden = ['password', 'remember_token'];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
        'is_active' => 'boolean',
    ];

    public function isAdmin(): bool { return $this->role === 'admin'; }
    public function isStudent(): bool { return $this->role === 'student'; }

    public function quizAttempts() { return $this->hasMany(QuizAttempt::class); }
    public function gceAttempts() { return $this->hasMany(GceAttempt::class); }
    public function studyPlans() { return $this->hasMany(StudyPlan::class); }
    public function lessonProgress() { return $this->hasMany(LessonProgress::class); }
    public function weaknessDetections() { return $this->hasMany(WeaknessDetection::class); }
    public function recommendations() { return $this->hasMany(Recommendation::class); }
}