<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StudyPlan extends Model
{
    use HasFactory;
    protected $table = 'study_plans';
    protected $fillable = [
        'user_id', 'subject_id', 'topic', 'description', 'scheduled_date',
        'duration', 'type', 'priority', 'is_completed', 'completed_at',
    ];
    protected $casts = [
        'scheduled_date' => 'date', 'duration' => 'integer',
        'is_completed' => 'boolean', 'completed_at' => 'datetime',
    ];

    public function user() { return $this->belongsTo(User::class); }

    public function subject() { return $this->belongsTo(Subject::class); }

    public function topic()
    {
        return $this->belongsTo(Topic::class);
    }
}
