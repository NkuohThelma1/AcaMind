<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('topics', function (Blueprint $table) {
            $table->id();

            // In your current schema, subjects are identified by `id`.
            // We keep this as an integer foreign key to subjects.
            // (Your request mentioned String/Foreign Key; however, your existing
            // tables use integer `id`s for subjects.)
            $table->foreignId('subject_id')->constrained()->onDelete('cascade');

            $table->enum('level', ['O-Level', 'A-Level']);
            $table->string('code')->unique();
            $table->string('title');
            $table->boolean('is_functional')->default(false);

            $table->timestamps();

            $table->index(['subject_id', 'level']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('topics');
    }
};

