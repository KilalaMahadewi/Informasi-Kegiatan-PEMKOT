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
        // Admin user
        User::factory()->create([
            'name' => 'Admin InfoKegiatan',
            'email' => 'admin@semarangkota.go.id',
            'role' => 'admin',
        ]);

        // Public user
        User::factory()->create([
            'name' => 'Public User',
            'email' => 'user@gmail.com',
            'role' => 'user',
        ]);

        // Seed events
        $this->call(EventSeeder::class);
    }
}
