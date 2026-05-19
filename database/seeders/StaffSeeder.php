<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class StaffSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table("staff")->insert([
            'first_name' => 'Bassam',
            'last_name' => 'Mohamad',
            'email' => 'bassam.mouhamad@gmail.com',
            'phone' => '+963-933614655',
            'link_type' => 'email',
            'link' => '',
            'about' => 'Strategic. Creative. Practical. An entrepreneur who strongly believes in the power of partnering with smart people and benefiting from collective knowledge. Meet Bassam – SIT’s co-founder and CEO.
email',
            'image' => '/images/myth-book.webp',
            'position_id' => 1,
            'team_id' => 1,
        ]);

        DB::table("staff")->insert([
            'first_name' => 'Karam',
            'last_name' => 'Ayoub',
            'email' => 'karamaioub552@gmail.com',
            'phone' => '+963-988415546',
            'link_type' => 'linkedIn',
            'link' => 'https://www.linkedin.com/in/karam-ayoub/',
            'about' => 'As a fullstack web developer at Syrian Information Technology (SIT) for over 2 years I have developed ERP systems for both governmental and private sector organizations, worked side by side with SIT development team on real production-level projects.',
            'image' => '/images',
            'position_id' => 4,
            'team_id' => 2,
        ]);

        DB::table("staff")->insert([
            'first_name' => 'John',
            'last_name' => 'Doe',
            'email' => 'john.doe@gmail.com',
            'phone' => '+963-987654321',
            'link_type' => 'xing',
            'link' => 'https://www.xing.com/',
            'about' => 'As a fullstack web developer at Syrian Information Technology (SIT) for over 2 years I have developed ERP systems for both governmental and private sector organizations, worked side by side with SIT development team on real production-level projects.',
            'image' => '/images/myth-book.webp',
            'position_id' => 16,
            'team_id' => 3,
        ]);
    }
}
