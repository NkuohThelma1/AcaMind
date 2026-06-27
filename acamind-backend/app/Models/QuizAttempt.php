<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuizAttempt extends Model
{
    use HasFactory;
    protected $fillable = [
        'user_id', 'quiz_id', 'score', 'total_questions', 'correct_answers',
        'wrong_answers', 'unanswered', 'time_taken', 'answers', 'status',
        'started_at', 'completed_at',
    ];
    protected $casts = [
        'answers' => 'array', 'score' => 'integer', 'total_questions' => 'integer',
        'correct_answers' => 'integer', 'wrong_answers' => 'integer',
        'unanswered' => 'integer', 'time_taken' => 'integer',
        'started_at' => 'datetime', 'completed_at' => 'datetime',
    ];

    public function user() { return $this->belongsTo(User::class); }
    public function quiz() { return $this->belongsTo(Quiz::class); }
}