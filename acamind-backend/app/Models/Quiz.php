<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Quiz extends Model
{
    use HasFactory;
    protected $fillable = [
        'subject_id', 'title', 'description', 'difficulty', 'duration',
        'total_questions', 'passing_score', 'is_active', 'is_adaptive',
    ];
    protected $casts = [
        'is_active' => 'boolean', 'is_adaptive' => 'boolean',
        'duration' => 'integer', 'total_questions' => 'integer', 'passing_score' => 'integer',
    ];

    public function subject() { return $this->belongsTo(Subject::class); }
    public function questions() { return $this->hasMany(Question::class); }

    public function attempts() { return $this->hasMany(QuizAttempt::class); }
}
