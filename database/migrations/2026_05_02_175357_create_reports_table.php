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
        Schema::create('reports', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email');
            $table->string('company');
            $table->string('country');
            $table->foreignId('msg_type_id')
                ->constrained('message_types')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();
            $table->foreignId('referral_source_id')
                ->constrained('referral_sources')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();
            $table->string('msg_body');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reports');
    }
};
