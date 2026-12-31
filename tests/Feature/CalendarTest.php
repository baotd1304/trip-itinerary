<?php

use App\Models\Car;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Role;

test('admin calendar displays vehicles and trip time ranges', function () {
    $admin = User::factory()->create();
    Role::create(['name' => 'admin']);
    Role::create(['name' => 'advisor']);
    Role::create(['name' => 'driver']);
    $admin->assignRole('admin');

    $advisor = User::factory()->create(['name' => 'Advisor Calendar']);
    $driver = User::factory()->create(['name' => 'Driver Calendar']);
    $car = Car::factory()->create(['name' => 'Car A']);

    Trip::query()->forceCreate([
        'car_id' => $car->id,
        'advisor_id' => $advisor->id,
        'driver_id' => $driver->id,
        'day' => Carbon::parse('2026-12-31')->toDateString(),
        'origin' => 'A',
        'destination' => 'B',
        'departure_time' => '07:00',
        'arrival_time' => '18:00',
        'odo_start' => 100,
        'odo_end' => 200,
        'distance' => 100,
        'status' => Trip::STATUS_CONFIRMED,
        'total_fee' => 100,
    ]);

    $this->actingAs($admin)
        ->get(route('admin.calendar', ['start' => '2026-12-28']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/Calendar')
            ->where('weekStart', '2026-12-28')
            ->where('weekEnd', '2027-01-03')
            ->where('cars.0.id', $car->id)
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.departureTime", '07:00')
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.arrivalTime", '18:00')
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.advisorName", 'Advisor Calendar')
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.driverName", 'Driver Calendar')
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.origin", 'A')
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.destination", 'B')
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.advisor_id", $advisor->id)
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.driver_id", $driver->id)
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.car.license_plate", $car->license_plate)
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.odo_start", 100)
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.odo_end", 200)
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.distance", 100)
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.note", null)
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.images", [])
            ->where("tripByCarAndDay.{$car->id}:2026-12-31.0.can.review", true)
        );
});
