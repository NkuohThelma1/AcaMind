<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('weakness_detections', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('subject_id')->constrained()->onDelete('cascade');
            $table->string('topic');
            $table->integer('score');
            $table->integer('attempts_count')->default(0);
            $table->enum('priority', ['low', 'medium', 'high'])->default('medium');
            $table->text('recommendation')->nullable();
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('weakness_detections'); }
};