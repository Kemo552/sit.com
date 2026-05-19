<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ReferralSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table("referral_sources")->insert(['title' => 'linkedIn',]);
        DB::table("referral_sources")->insert(['title' => 'xing',]);
        DB::table("referral_sources")->insert(['title' => 'personal contact',]);
        DB::table("referral_sources")->insert(['title' => 'social media',]);
        DB::table("referral_sources")->insert(['title' => 'chatGPT',]);
        DB::table("referral_sources")->insert(['title' => 'google',]);
        DB::table("referral_sources")->insert(['title' => 'other',]);
    }
}
