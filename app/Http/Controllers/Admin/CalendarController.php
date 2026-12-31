<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Car;
use App\Models\Trip;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class CalendarController extends Controller
{
    public function __invoke(Request $request): Response
    {
        Gate::authorize('viewAny', Trip::class);

        $start = $request->validate([
            'start' => ['nullable', 'date_format:Y-m-d'],
        ]);

        $weekStart = isset($start['start'])
            ? CarbonImmutable::parse($start['start'])->startOfWeek(CarbonImmutable::MONDAY)
            : CarbonImmutable::now()->startOfWeek(CarbonImmutable::MONDAY);

        $weekEnd = $weekStart->addDays(6);
        $trips = Trip::query()
            ->with([
                'advisor:id,name',
                'driver:id,name',
                'car:id,license_plate',
                'images',
                'tripExpense',
                'reviewer:id,name',
                'pendingReopenRequest.requester:id,name',
                'latestReopenRequest.requester:id,name',
                'latestReopenRequest.reviewer:id,name',
            ])
            ->whereBetween('day', [$weekStart->toDateString(), $weekEnd->toDateString()])
            ->whereIn('status', [
                Trip::STATUS_PENDING,
                Trip::STATUS_EDITING,
                Trip::STATUS_CONFIRMED,
            ])
            ->orderBy('day')
            ->orderBy('departure_time')
            ->get();

        $user = $request->user();
        $trips->each(function (Trip $trip) use ($user): void {
            $trip->setAttribute('can', [
                'update' => $user->can('update', $trip),
                'delete' => $user->can('delete', $trip),
                'requestReopen' => $user->can('requestReopen', $trip),
                'review' => $user->can('review', $trip),
                'reviewReopen' => $user->can('reviewReopen', $trip),
            ]);
        });

        $tripByCarAndDay = $trips
            ->groupBy(fn (Trip $trip): string => "{$trip->car_id}:{$trip->day->format('Y-m-d')}")
            ->map(fn ($group): array => $group->map(fn (Trip $trip): array => [
                ...$trip->toArray(),
                'car_id' => $trip->car_id,
                'origin' => $trip->origin,
                'destination' => $trip->destination,
                'departure_time' => $trip->departure_time,
                'arrival_time' => $trip->arrival_time,
                'odo_start' => $trip->odo_start,
                'odo_end' => $trip->odo_end,
                'distance' => $trip->distance,
                'total_fee' => $trip->total_fee,
                'note' => $trip->note,
                'status' => $trip->status,
                'departureTime' => substr($trip->departure_time, 0, 5),
                'arrivalTime' => substr($trip->arrival_time, 0, 5),
                'advisorName' => $trip->advisor?->name,
                'driverName' => $trip->driver?->name,
            ])->values()->all());

        $cars = Car::query()
            ->where('is_active', true)
            ->orderBy('name')
            ->get(['id', 'name', 'brand', 'model', 'license_plate']);

        $calendarCars = $cars->map(fn (Car $car): array => [
            'id' => $car->id,
            'name' => $car->name,
            'brand' => $car->brand,
            'model' => $car->model,
            'licensePlate' => $car->license_plate,
        ]);

        $days = collect(range(0, 6))->map(fn (int $offset): array => [
            'date' => $weekStart->addDays($offset)->toDateString(),
            'dayName' => $weekStart->addDays($offset)->format('l'),
            'dayNumber' => $weekStart->addDays($offset)->format('j'),
            'monthName' => $weekStart->addDays($offset)->format('F'),
        ]);

        return Inertia::render('admin/Calendar', [
            'cars' => $calendarCars,
            'days' => $days,
            'tripByCarAndDay' => $tripByCarAndDay,
            'weekStart' => $weekStart->toDateString(),
            'weekEnd' => $weekEnd->toDateString(),
            'previousWeek' => $weekStart->subWeek()->toDateString(),
            'nextWeek' => $weekStart->addWeek()->toDateString(),
            'carsForDialog' => $cars,
            'advisors' => User::role('advisor')
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name']),
            'drivers' => User::role('driver')
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name']),
        ]);
    }
}
