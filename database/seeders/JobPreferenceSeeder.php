<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class JobPreferenceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('job_preferences')->insert(['job_list_id' => 3, 'preference' => 'Bachelor’s degree or equivalent professional experience.']);
        DB::table('job_preferences')->insert(['job_list_id' => 3, 'preference' => 'Experience in a consulting, business analysis, or functional lead role, ideally within the insurance industry.']);
        DB::table('job_preferences')->insert(['job_list_id' => 3, 'preference' => 'Strong understanding of insurance business processes and digital transformation in this sector.']);
        DB::table('job_preferences')->insert(['job_list_id' => 3, 'preference' => 'Exceptional stakeholder management and communication skills, with the ability to work effectively with senior partners and clients.']);
        DB::table('job_preferences')->insert(['job_list_id' => 3, 'preference' => 'Experience in gathering and defining business requirements for technology solutions and translating them into actionable plans.']);
        DB::table('job_preferences')->insert(['job_list_id' => 3, 'preference' => 'Comfortable working in agile environments and adapting to evolving project requirements.']);
        DB::table('job_preferences')->insert(['job_list_id' => 3, 'preference' => 'Professional and proactive, with the ability to work independently as well as within a team.']);
    }
}
