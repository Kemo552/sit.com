<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('job_applications', function (Blueprint $table) {
            $table->id();
            $table->string('full_name');
            $table->string('email');
            $table->text('comment')->nullable(true);
            $table->string('file_url')->nullable(true);
            $table->foreignId('referral_source_id')
                ->constrained('referral_sources')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();
            $table->foreignId('job_list_id')
                ->constrained('job_lists')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('job_applications');
    }
};
