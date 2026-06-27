<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('flashcards', function (Blueprint $table) {
            $table->id();
            $table->foreignId('subject_id')->constrained()->onDelete('cascade');
            $table->enum('level', ['olevel', 'alevel']);
            $table->string('topic_key');
            $table->text('front_text');
            $table->text('back_text');
            $table->timestamps();

            $table->index(['subject_id', 'level', 'topic_key']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('flashcards');
    }
};

