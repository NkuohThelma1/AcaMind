<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Question extends Model
{
    use HasFactory;
    protected $fillable = [
        'quiz_id', 'question', 'options', 'correct_answer',
        'explanation', 'difficulty', 'points', 'order',
    ];
    protected $casts = [
        'options' => 'array', 'points' => 'integer', 'order' => 'integer',
    ];

    public function quiz() { return $this->belongsTo(Quiz::class); }

    public function topic()
    {
        return $this->belongsTo(Topic::class);
    }
}
