<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Flashcard extends Model
{
    use HasFactory;

    protected $fillable = [
        'subject_id',
        'level',
        'topic_key',
        'front_text',
        'back_text',
    ];

    protected $casts = [
        'subject_id' => 'integer',
    ];

    public function subject()
    {
        return $this->belongsTo(Subject::class);
    }
}

