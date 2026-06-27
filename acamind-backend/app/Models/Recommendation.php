<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Recommendation extends Model
{
    use HasFactory;
    protected $fillable = [
        'user_id', 'subject_id', 'type', 'title', 'reason', 'reference_id', 'is_viewed',
    ];
    protected $casts = [
        'reference_id' => 'integer', 'is_viewed' => 'boolean',
    ];

    public function user() { return $this->belongsTo(User::class); }

    public function subject() { return $this->belongsTo(Subject::class); }

    public function topic()
    {
        return $this->belongsTo(Topic::class);
    }
}
