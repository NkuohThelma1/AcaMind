<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WeaknessDetection extends Model
{
    use HasFactory;
    protected $table = 'weakness_detections';
    protected $fillable = [
        'user_id', 'subject_id', 'topic', 'score', 'attempts_count', 'priority', 'recommendation',
    ];
    protected $casts = [
        'score' => 'integer', 'attempts_count' => 'integer',
    ];

    public function user() { return $this->belongsTo(User::class); }

    public function subject() { return $this->belongsTo(Subject::class); }

    public function topic()
    {
        return $this->belongsTo(Topic::class);
    }
}
