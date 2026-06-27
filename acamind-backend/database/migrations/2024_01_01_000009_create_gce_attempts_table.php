<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('gce_attempts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('gce_exam_id')->constrained()->onDelete('cascade');
            $table->integer('score');
            $table->string('predicted_grade');
            $table->integer('total_questions');
            $table->integer('correct_answers');
            $table->integer('time_taken');
            $table->json('answers')->nullable();
            $table->timestamp('started_at');
            $table->timestamp('completed_at')->nullable();
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('gce_attempts'); }
};