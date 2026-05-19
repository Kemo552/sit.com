<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class JobTypesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table("job_types")->insert(['title' => 'technical']);
        DB::table("job_types")->insert(['title' => 'non-technical']);
        DB::table("job_types")->insert(['title' => 'internship']);
    }
}
