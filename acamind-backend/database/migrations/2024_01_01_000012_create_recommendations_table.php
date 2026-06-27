<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('recommendations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('subject_id')->constrained()->onDelete('cascade');
            $table->enum('type', ['lesson', 'quiz', 'topic'])->default('lesson');
            $table->string('title');
            $table->text('reason');
            $table->foreignId('reference_id')->nullable();
            $table->boolean('is_viewed')->default(false);
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('recommendations'); }
};