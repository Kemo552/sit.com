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
        Schema::create('job_role_descriptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('job_list_id')
                ->constrained('job_lists')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();
            $table->string('description');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('job_role_descriptions');
    }
};
