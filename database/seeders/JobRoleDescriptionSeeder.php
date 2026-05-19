<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class JobRoleDescriptionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('job_role_descriptions')->insert(['job_list_id' => 3, 'description' => 'Collaborate closely with our London-based senior partners to engage insurance clients in solution discussions and integration projects.']);
        DB::table('job_role_descriptions')->insert(['job_list_id' => 3, 'description' => 'Act as the primary liaison between clients and our internal teams, gathering, documenting, and structuring business and functional requirements.']);
        DB::table('job_role_descriptions')->insert(['job_list_id' => 3, 'description' => 'Lead discovery sessions and facilitate workshops to align client needs with platform functionalities.']);
        DB::table('job_role_descriptions')->insert(['job_list_id' => 3, 'description' => 'Translate business requirements into actionable tasks for development teams, ensuring a seamless delivery process.']);
        DB::table('job_role_descriptions')->insert(['job_list_id' => 3, 'description' => 'Support the technical integration process (may vary depending on the project) and maintain ongoing client communication.']);
        DB::table('job_role_descriptions')->insert(['job_list_id' => 3, 'description' => 'Create detailed documentation for requirements, workflows, and tasks for the development team.']);
        DB::table('job_role_descriptions')->insert(['job_list_id' => 3, 'description' => 'Play a role in business development by contributing to early-stage discussions and potentially helping shape proposals and sales strategies.']);
    }
}
