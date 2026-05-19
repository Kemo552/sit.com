<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PositionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table("positions")->insert(['title' => 'Co-founder & CEO',]);
        DB::table("positions")->insert(['title' => 'Front-end engineer',]);
        DB::table("positions")->insert(['title' => 'Back-end engineer',]);
        DB::table("positions")->insert(['title' => 'Full-stack engineer',]);
        DB::table("positions")->insert(['title' => 'Software architect',]);
        DB::table("positions")->insert(['title' => 'DevOps engineer',]);
        DB::table("positions")->insert(['title' => 'Mobile engineer',]);
        DB::table("positions")->insert(['title' => 'iOS engineers',]);
        DB::table("positions")->insert(['title' => 'Hybrid mobile engineer',]);
        DB::table("positions")->insert(['title' => 'Android engineer',]);
        DB::table("positions")->insert(['title' => 'Data engineer',]);
        DB::table("positions")->insert(['title' => 'Data scientist',]);
        DB::table("positions")->insert(['title' => 'Data analyst',]);
        DB::table("positions")->insert(['title' => 'Embedded software engineer',]);
        DB::table("positions")->insert(['title' => 'IT Project Manager',]);
        DB::table("positions")->insert(['title' => 'Quality assurance engineer',]);
    }
}
