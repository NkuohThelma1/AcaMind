<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Subject extends Model
{
    use HasFactory;
    protected $fillable = ['code', 'name', 'slug', 'level', 'category', 'description', 'icon', 'color', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];

    public function topics() { return $this->hasMany(Topic::class); }
    public function lessons() { return $this->hasMany(Lesson::class); }
    public function quizzes() { return $this->hasMany(Quiz::class); }
    public function gceExams() { return $this->hasMany(GceExam::class); }
}