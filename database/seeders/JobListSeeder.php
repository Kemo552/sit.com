<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class JobListSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table("job_lists")->insert([
            'title' => 'PHP Laravel Backend developer',
            'job_type_id' => 1,
            'position_id' => 3,
            'location_id' => 1,
            'brief' => 'Main job focuses on developing RESTful APIs for both governmental and private clients',
            'purpose' => 'We are seeking a highly capable and professional Digital Transformation Consultant to join SIT’s London office and work closely with our senior partners to lead client-facing engagements with insurance companies. This role is key to integrating cutting-edge technology solutions and driving digital transformation across the insurance industry.'
        ]);

        DB::table("job_lists")->insert([
            'title' => 'Business Analyst',
            'job_type_id' => 1,
            'position_id' => 13,
            'location_id' => 1,
            'brief' => 'Lorem ipsum dolur',
            'purpose' => 'We are seeking a highly capable and professional Digital Transformation Consultant to join SIT’s London office and work closely with our senior partners to lead client-facing engagements with insurance companies. This role is key to integrating cutting-edge technology solutions and driving digital transformation across the insurance industry.'
        ]);

        DB::table("job_lists")->insert([
            'title' => 'Digital Transformation Consultant – Insurance',
            'job_type_id' => 1,
            'position_id' => 13,
            'location_id' => 1,
            'brief' => 'If you’re someone who thrives in a collaborative, high-impact role – working with senior partners and key clients to drive technology integration in the insurance industry – we’d love to hear from you!',
            'purpose' => 'We are seeking a highly capable and professional Digital Transformation Consultant to join SIT’s London office and work closely with our senior partners to lead client-facing engagements with insurance companies. This role is key to integrating cutting-edge technology solutions and driving digital transformation across the insurance industry.'
        ]);

        DB::table("job_lists")->insert([
            'title' => 'Experienced Data Engineer',
            'job_type_id' => 1,
            'position_id' => 12,
            'location_id' => 1,
            'brief' => 'Lorem ipsum dolur',
            'purpose' => 'We are seeking a highly capable and professional Digital Transformation Consultant to join SIT’s London office and work closely with our senior partners to lead client-facing engagements with insurance companies. This role is key to integrating cutting-edge technology solutions and driving digital transformation across the insurance industry.'
        ]);


        DB::table("job_lists")->insert([
            'title' => 'Sales Enablement Associate',
            'job_type_id' => 2,
            'position_id' => 13,
            'location_id' => 1,
            'brief' => 'Lorem ipsum dolur',
            'purpose' => 'We are seeking a highly capable and professional Digital Transformation Consultant to join SIT’s London office and work closely with our senior partners to lead client-facing engagements with insurance companies. This role is key to integrating cutting-edge technology solutions and driving digital transformation across the insurance industry.'
        ]);

        DB::table("job_lists")->insert([
            'title' => 'Sales Enablement & Proposal Manager',
            'job_type_id' => 2,
            'position_id' => 13,
            'location_id' => 1,
            'brief' => 'Lorem ipsum dolur',
            'purpose' => 'We are seeking a highly capable and professional Digital Transformation Consultant to join SIT’s London office and work closely with our senior partners to lead client-facing engagements with insurance companies. This role is key to integrating cutting-edge technology solutions and driving digital transformation across the insurance industry.'
        ]);

        DB::table("job_lists")->insert([
            'title' => 'Client Success Manager',
            'job_type_id' => 2,
            'position_id' => 16,
            'location_id' => 1,
            'brief' => 'Lorem ipsum dolur',
            'purpose' => 'We are seeking a highly capable and professional Digital Transformation Consultant to join SIT’s London office and work closely with our senior partners to lead client-facing engagements with insurance companies. This role is key to integrating cutting-edge technology solutions and driving digital transformation across the insurance industry.'
        ]);


        DB::table("job_lists")->insert([
            'title' => 'Project Manager',
            'job_type_id' => 3,
            'position_id' => 15,
            'location_id' => 1,
            'brief' => 'Lorem ipsum dolur',
            'purpose' => 'We are seeking a highly capable and professional Digital Transformation Consultant to join SIT’s London office and work closely with our senior partners to lead client-facing engagements with insurance companies. This role is key to integrating cutting-edge technology solutions and driving digital transformation across the insurance industry.'
        ]);
    }
}
