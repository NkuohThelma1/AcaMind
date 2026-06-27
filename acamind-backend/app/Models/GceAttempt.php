<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class GceAttempt extends Model
{
    use HasFactory;
    protected $table = 'gce_attempts';
    protected $fillable = [
        'user_id', 'gce_exam_id', 'score', 'predicted_grade', 'total_questions',
        'correct_answers', 'time_taken', 'answers', 'started_at', 'completed_at',
    ];
    protected $casts = [
        'answers' => 'array', 'score' => 'integer', 'total_questions' => 'integer',
        'correct_answers' => 'integer', 'time_taken' => 'integer',
        'started_at' => 'datetime', 'completed_at' => 'datetime',
    ];

    public function user() { return $this->belongsTo(User::class); }
    public function gceExam() { return $this->belongsTo(GceExam::class); }
}