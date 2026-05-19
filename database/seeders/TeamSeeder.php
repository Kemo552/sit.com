<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TeamSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table("teams")->insert(['name' => 'Management office',]);
        DB::table("teams")->insert(['name' => 'Development office',]);
        DB::table("teams")->insert(['name' => 'Quality office',]);
        DB::table("teams")->insert(['name' => 'Data science office',]);
    }
}
