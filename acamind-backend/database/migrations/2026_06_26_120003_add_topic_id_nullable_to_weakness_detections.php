<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('weakness_detections', function (Blueprint $table) {
            $table->foreignId('topic_id')->nullable()->after('subject_id');
            $table->foreign('topic_id')->references('id')->on('topics')->nullOnDelete();
            $table->index('topic_id');
        });
    }

    public function down(): void
    {
        Schema::table('weakness_detections', function (Blueprint $table) {
            $table->dropForeign(['topic_id']);
            $table->dropIndex(['topic_id']);
            $table->dropColumn('topic_id');
        });
    }
};

