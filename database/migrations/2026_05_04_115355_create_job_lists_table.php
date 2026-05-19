<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Schema\ForeignIdColumnDefinition;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('job_lists', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->ForeignId('job_type_id')
                ->constrained('job_types')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();
            $table->ForeignId('position_id')
                ->constrained('positions')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();
            $table->foreignId('location_id')
                ->constrained('locations')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();
            $table->string('brief');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('job_lists');
    }
};
