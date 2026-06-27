<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class GceQuestion extends Model
{
    use HasFactory;
    protected $table = 'gce_questions';
    protected $fillable = [
        'gce_exam_id', 'question', 'options', 'correct_answer', 'explanation', 'order',
    ];
    protected $casts = [
        'options' => 'array', 'order' => 'integer',
    ];

    public function gceExam() { return $this->belongsTo(GceExam::class); }
}