<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class GceExam extends Model
{
    use HasFactory;
    protected $table = 'gce_exams';
    protected $fillable = [
        'subject_id', 'title', 'year', 'session', 'paper',
        'duration', 'total_questions', 'instructions', 'is_active',
    ];
    protected $casts = [
        'is_active' => 'boolean', 'duration' => 'integer', 'total_questions' => 'integer',
    ];

    public function subject() { return $this->belongsTo(Subject::class); }
    public function questions() { return $this->hasMany(GceQuestion::class); }
    public function attempts() { return $this->hasMany(GceAttempt::class); }
}