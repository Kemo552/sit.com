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
        Schema::create('staff', function (Blueprint $table) {
            $table->id();
            $table->string('first_name');
            $table->string('last_name');
            $table->string('email');
            $table->string('phone');
            $table->enum('link_type', ['email', 'linkedIn', 'xing'])->default('email');
            $table->string('link')->nullable(true);
            $table->string('about');
            $table->string('image');
            $table->foreignId('position_id')
                ->constrained('positions')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();
            $table->foreignId('team_id')
                ->constrained('teams')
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
        Schema::dropIfExists('staff');
    }
};
