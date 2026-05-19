<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);

        $this->call([
            MessageTypeSeeder::class,
            ReferralSeeder::class,
            PositionSeeder::class,
            TeamSeeder::class,
            StaffSeeder::class,
            JobTypesSeeder::class,
            LocationSeeder::class,
            JobListSeeder::class,
            JobRoleDescriptionSeeder::class,
            JobPreferenceSeeder::class,
        ]);
    }
}
