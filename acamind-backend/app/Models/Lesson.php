<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Lesson extends Model
{
    use HasFactory;
    protected $fillable = [
        'subject_id', 'title', 'content', 'video_url', 'file_path',
        'type', 'duration', 'order', 'is_active',
    ];
    protected $casts = [
        'is_active' => 'boolean', 'duration' => 'integer', 'order' => 'integer',
    ];

    public function subject() { return $this->belongsTo(Subject::class); }
    public function progress() { return $this->hasMany(LessonProgress::class); }
}