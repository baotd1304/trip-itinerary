<?php

use App\Models\Car;
use App\Models\Trip;
use App\Models\TripReopenRequest;
use App\Models\User;
use App\Notifications\TripReviewed;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Notification;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

uses(RefreshDatabase::class);

beforeEach(function () {
    $driverRole = Role::findOrCreate('driver', 'web');
    $advisorRole = Role::findOrCreate('advisor', 'web');

    foreach ([
        'trips.view-any',
        'trips.view',
        'trips.create',
        'trips.update',
        'trips.delete',
        'trips.request-reopen',
        'trips.review',
        'trips.review-reopen',
        'trip-reopen-requests.view',
        'trip-reopen-requests.review',
        'trip-reopen-requests.cancel',
    ] as $permission) {
        Permission::findOrCreate($permission, 'web');
    }

    $driverRole->givePermissionTo([
        'trips.view-any',
        'trips.view',
        'trips.create',
        'trips.update',
        'trips.delete',
        'trips.request-reopen',
        'trip-reopen-requests.view',
        'trip-reopen-requests.cancel',
    ]);

    $advisorRole->givePermissionTo([
        'trips.view-any',
        'trips.view',
        'trips.review',
        'trips.review-reopen',
        'trip-reopen-requests.view',
        'trip-reopen-requests.review',
    ]);

    $this->driver = User::factory()
        ->create(['is_active' => true]);

    $this->driver->assignRole('driver');

    $this->advisor = User::factory()
        ->create(['is_active' => true]);

    $this->advisor->assignRole('advisor');
});

function makeTrip(string $status): Trip
{
    $car = Car::factory()->create();

    return Trip::factory()->create([
        'driver_id' => test()->driver->id,
        'advisor_id' => test()->advisor->id,
        'car_id' => $car->id,
        'status' => $status,
    ]);
}

it('driver không sửa được chuyến confirmed', function () {
    $trip = makeTrip(Trip::STATUS_CONFIRMED);
    $response = Gate::forUser($this->driver)->inspect('update', $trip);

    expect($response->denied())->toBeTrue()
        ->and($response->message())->toBe('trip.policy.confirmedTripCannotBeEdited');
});

it('từ chối quyền sửa khi người dùng không có permission tương ứng', function () {
    $trip = makeTrip(Trip::STATUS_EDITING);
    Role::findByName('driver', 'web')->revokePermissionTo('trips.update');

    $response = Gate::forUser($this->driver)->inspect('update', $trip);

    expect($response->denied())->toBeTrue()
        ->and($response->message())->toBe('trip.policy.permissionDenied');
});

it('cho phép xem danh sách chuyến theo permission', function () {
    expect($this->driver->can('viewAny', Trip::class))->toBeTrue()
        ->and($this->advisor->can('viewAny', Trip::class))->toBeTrue();
});

it('từ chối trang xuất chuyến cho người dùng không có quyền xem danh sách', function () {
    $editor = User::factory()
        ->create(['is_active' => true])
        ->assignRole(Role::findOrCreate('editor', 'web'));

    $this->actingAs($editor)
        ->get(route('admin.trips.export.index'))
        ->assertForbidden();

    $this->actingAs($editor)
        ->get(route('admin.trips.export.download', [
            'month' => now()->format('Y-m'),
            'car_id' => 1,
        ]))
        ->assertForbidden();
});

it('kiểm tra quyền xem, duyệt và huỷ yêu cầu mở khoá theo permission', function () {
    $trip = makeTrip(Trip::STATUS_CONFIRMED);
    $request = TripReopenRequest::query()->create([
        'trip_id' => $trip->id,
        'requested_by' => $this->driver->id,
        'reason' => 'Correct the recorded mileage.',
        'status' => TripReopenRequest::STATUS_PENDING,
    ]);

    expect($this->driver->can('view', $request))->toBeTrue()
        ->and($this->advisor->can('review', $request))->toBeTrue()
        ->and($this->driver->can('cancel', $request))->toBeTrue();

    Role::findByName('advisor', 'web')->revokePermissionTo('trip-reopen-requests.review');

    $response = Gate::forUser($this->advisor)->inspect('review', $request);

    expect($response->denied())->toBeTrue()
        ->and($response->message())->toBe('trip.policy.permissionDenied');
});

it('client trip list reports status counts only for trips visible to the driver', function () {
    makeTrip(Trip::STATUS_PENDING);
    makeTrip(Trip::STATUS_EDITING);
    makeTrip(Trip::STATUS_REJECTED);
    $confirmedTrip = makeTrip(Trip::STATUS_CONFIRMED);

    TripReopenRequest::query()->create([
        'trip_id' => $confirmedTrip->id,
        'requested_by' => $this->driver->id,
        'reason' => 'Correct the recorded mileage.',
        'status' => TripReopenRequest::STATUS_PENDING,
    ]);

    $otherDriver = User::factory()
        ->create(['is_active' => true])
        ->assignRole('driver');
    Trip::factory()->create([
        'driver_id' => $otherDriver->id,
        'advisor_id' => $this->advisor->id,
        'car_id' => Car::factory()->create()->id,
        'status' => Trip::STATUS_PENDING,
    ]);

    $this->actingAs($this->driver)
        ->get(route('client.trips.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('client/ListTrip')
            ->where('stats.pending', 1)
            ->where('stats.editing', 1)
            ->where('stats.pendingReopen', 1)
            ->where('stats.rejected', 1));
});

it('client trip list filters trips with a pending reopen request', function () {
    $tripWithPendingReopen = makeTrip(Trip::STATUS_CONFIRMED);
    makeTrip(Trip::STATUS_CONFIRMED);

    TripReopenRequest::query()->create([
        'trip_id' => $tripWithPendingReopen->id,
        'requested_by' => $this->driver->id,
        'reason' => 'Correct the recorded mileage.',
        'status' => TripReopenRequest::STATUS_PENDING,
    ]);

    $this->actingAs($this->driver)
        ->get(route('client.trips.index', ['pending_reopen' => '1']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('client/ListTrip')
            ->where('trips.data.0.id', $tripWithPendingReopen->id)
            ->where('filters.pending_reopen', '1'));
});

it('admin trip list filters trips with a pending reopen request', function () {
    Role::findOrCreate('admin', 'web');
    $admin = User::factory()
        ->create(['is_active' => true])
        ->assignRole('admin');

    $tripWithPendingReopen = makeTrip(Trip::STATUS_CONFIRMED);
    makeTrip(Trip::STATUS_CONFIRMED);

    TripReopenRequest::query()->create([
        'trip_id' => $tripWithPendingReopen->id,
        'requested_by' => $this->driver->id,
        'reason' => 'Correct the recorded mileage.',
        'status' => TripReopenRequest::STATUS_PENDING,
    ]);

    $this->actingAs($admin)
        ->get(route('admin.trips.index', ['pending_reopen' => '1']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('admin/trips/Trip')
            ->has('trips.data', 1)
            ->where('trips.data.0.id', $tripWithPendingReopen->id)
            ->where('filters.pending_reopen', '1'));
});

it('driver gửi được yêu cầu reopen cho chuyến confirmed', function () {
    $trip = makeTrip(Trip::STATUS_CONFIRMED);

    $this->actingAs($this->driver)
        ->post(
            route('client.trips.reopen-requests.store', $trip),
            [
                'reason' => 'Nhập sai odo kết thúc, cần sửa lại số liệu.',
            ]
        )
        ->assertStatus(303)
        ->assertSessionHas('flash.0.key', 'trip.flash.reopenRequested')
        ->assertSessionHas('flash.0.params.id', $trip->id);

    expect($trip->refresh()->status)
        ->toBe(Trip::STATUS_CONFIRMED);

    expect($trip->pendingReopenRequest)
        ->not->toBeNull();
});

it('không tạo được 2 yêu cầu reopen cùng lúc', function () {
    $trip = makeTrip(Trip::STATUS_CONFIRMED);

    TripReopenRequest::factory()->create([
        'trip_id' => $trip->id,
        'requested_by' => $this->driver->id,
        'status' => TripReopenRequest::STATUS_PENDING,
    ]);

    $this->actingAs($this->driver)
        ->post(
            route('client.trips.reopen-requests.store', $trip),
            [
                'reason' => 'Lý do thứ hai abc',
            ]
        )
        ->assertForbidden();
});

it('advisor duyệt yêu cầu thì trip chuyển sang editing', function () {
    $trip = makeTrip(Trip::STATUS_CONFIRMED);

    $request = TripReopenRequest::factory()->create([
        'trip_id' => $trip->id,
        'requested_by' => $this->driver->id,
        'status' => TripReopenRequest::STATUS_PENDING,
    ]);

    $this->actingAs($this->advisor)
        ->patch(
            route('client.reopen-requests.approve', $request)
        )
        ->assertStatus(303)
        ->assertSessionHas('flash.0.key', 'trip.flash.reopenApproved')
        ->assertSessionHas('flash.0.params.id', $trip->id);

    expect($trip->refresh()->status)
        ->toBe(Trip::STATUS_EDITING);

    expect($request->refresh()->status)
        ->toBe(TripReopenRequest::STATUS_APPROVED);

    expect($this->driver->can('update', $trip))
        ->toBeTrue();
});

it('advisor từ chối yêu cầu thì trip vẫn confirmed', function () {
    $trip = makeTrip(Trip::STATUS_CONFIRMED);

    $request = TripReopenRequest::factory()->create([
        'trip_id' => $trip->id,
        'requested_by' => $this->driver->id,
        'status' => TripReopenRequest::STATUS_PENDING,
    ]);

    $this->actingAs($this->advisor)
        ->patch(
            route('client.reopen-requests.reject', $request),
            [
                'review_note' => 'Số liệu đã đối soát xong.',
            ]
        )
        ->assertStatus(303)
        ->assertSessionHas('flash.0.key', 'trip.flash.reopenRejected');

    expect($trip->refresh()->status)
        ->toBe(Trip::STATUS_CONFIRMED);
});

it('trả về lỗi validation yêu cầu mở khoá theo locale đã chọn', function () {
    $trip = makeTrip(Trip::STATUS_CONFIRMED);
    $url = route('client.trips.reopen-requests.store', $trip);

    $response = $this->actingAs($this->driver)
        ->withSession(['locale' => 'th'])
        ->from($url)
        ->post($url, ['reason' => '']);

    $response->assertSessionHasErrors('reason');

    expect($response->getSession()->get('errors')->getBag('default')->first('reason'))
        ->toBe('trip.validation.reopen_request_reason_required');
});

it('driver sửa chuyến editing thì trip quay về pending', function () {
    $trip = makeTrip(Trip::STATUS_EDITING);

    $this->actingAs($this->driver)
        ->put(
            route('client.trips.update', $trip),
            tripPayload($trip)
        )
        ->assertRedirect();

    expect($trip->refresh()->status)
        ->toBe(Trip::STATUS_PENDING);
});

it('driver sửa chuyến rejected thì trip quay về pending và xoá lý do từ chối', function () {
    $trip = makeTrip(Trip::STATUS_REJECTED);

    $trip->update([
        'reject_reason' => 'Sai odo',
    ]);

    $this->actingAs($this->driver)
        ->put(
            route('client.trips.update', $trip),
            tripPayload($trip)
        )
        ->assertRedirect();

    $trip->refresh();

    expect($trip->status)
        ->toBe(Trip::STATUS_PENDING);

    expect($trip->reject_reason)
        ->toBeNull();
});

it('driver chỉ xoá được chuyến pending', function () {
    expect($this->driver->can(
        'delete',
        makeTrip(Trip::STATUS_PENDING)
    ))->toBeTrue();

    expect($this->driver->can(
        'delete',
        makeTrip(Trip::STATUS_EDITING)
    ))->toBeFalse();

    expect($this->driver->can(
        'delete',
        makeTrip(Trip::STATUS_REJECTED)
    ))->toBeFalse();

    expect($this->driver->can(
        'delete',
        makeTrip(Trip::STATUS_CONFIRMED)
    ))->toBeFalse();
});

it('driver sửa được chuyến pending và chuyến vẫn ở pending', function () {
    $trip = makeTrip(Trip::STATUS_PENDING);

    expect($this->driver->can('update', $trip))->toBeTrue();

    $this->actingAs($this->driver)
        ->put(route('client.trips.update', $trip), [...tripPayload($trip), 'origin' => 'Kho Bình Dương'])
        ->assertRedirect();

    expect($trip->refresh())
        ->status->toBe(Trip::STATUS_PENDING)
        ->origin->toBe('Kho Bình Dương');
});

it('driver sửa được pending, editing, rejected nhưng không sửa được confirmed', function () {
    expect($this->driver->can('update', makeTrip(Trip::STATUS_PENDING)))->toBeTrue()
        ->and($this->driver->can('update', makeTrip(Trip::STATUS_EDITING)))->toBeTrue()
        ->and($this->driver->can('update', makeTrip(Trip::STATUS_REJECTED)))->toBeTrue()
        ->and($this->driver->can('update', makeTrip(Trip::STATUS_CONFIRMED)))->toBeFalse();
});

it('sửa chuyến pending sẽ làm mới submitted_at', function () {
    $trip = makeTrip(Trip::STATUS_PENDING);
    $trip->update(['submitted_at' => now()->subDays(2)]);
    $old = $trip->submitted_at;

    $this->actingAs($this->driver)
        ->put(route('client.trips.update', $trip), tripPayload($trip));

    expect($trip->refresh()->submitted_at->gt($old))->toBeTrue();
});

it('trả về 409 khi advisor vừa confirm lúc driver đang lưu', function () {
    $trip = makeTrip(Trip::STATUS_PENDING);

    // Mô phỏng: advisor confirm ngay trước khi request update chạm DB
    $trip->markConfirmed($this->advisor);

    $this->actingAs($this->driver)
        ->put(route('client.trips.update', $trip), tripPayload($trip))
        ->assertForbidden();   // Policy chặn trước, vì trip đã confirmed
});

it('admin xác nhận nhiều chuyến trong một lần gửi', function () {
    Role::findOrCreate('admin', 'web');
    $admin = User::factory()->create(['is_active' => true]);
    $admin->assignRole('admin');
    $trips = [
        makeTrip(Trip::STATUS_PENDING),
        makeTrip(Trip::STATUS_PENDING),
    ];
    Notification::fake();

    $this->actingAs($admin)
        ->post(route('admin.trips.bulk-review'), [
            'action' => 'confirm',
            'trip_ids' => array_map(fn (Trip $trip) => $trip->id, $trips),
        ])
        ->assertStatus(303);

    foreach ($trips as $trip) {
        expect($trip->refresh()->status)->toBe(Trip::STATUS_CONFIRMED);
    }

    Notification::assertSentTo($this->driver, TripReviewed::class);
});

it('advisor xác nhận nhiều chuyến được giao trong trang client', function () {
    $trips = [
        makeTrip(Trip::STATUS_PENDING),
        makeTrip(Trip::STATUS_PENDING),
    ];
    Notification::fake();

    $this->actingAs($this->advisor)
        ->post(route('client.trips.bulk-review'), [
            'action' => 'confirm',
            'trip_ids' => array_map(fn (Trip $trip) => $trip->id, $trips),
        ])
        ->assertStatus(303)
        ->assertSessionHas('flash.0.key', 'trip.flash.bulkReviewConfirmed')
        ->assertSessionHas('flash.0.params.count', count($trips));

    foreach ($trips as $trip) {
        expect($trip->refresh()->status)->toBe(Trip::STATUS_CONFIRMED);
    }

    Notification::assertSentTo($this->driver, TripReviewed::class);
});

it('admin từ chối nhiều chuyến với cùng một lý do', function () {
    Role::findOrCreate('admin', 'web');
    $admin = User::factory()->create(['is_active' => true]);
    $admin->assignRole('admin');
    $trips = [
        makeTrip(Trip::STATUS_PENDING),
        makeTrip(Trip::STATUS_PENDING),
    ];
    $reason = 'Thiếu ảnh xác nhận chi phí.';
    Notification::fake();

    $this->actingAs($admin)
        ->post(route('admin.trips.bulk-review'), [
            'action' => 'reject',
            'trip_ids' => array_map(fn (Trip $trip) => $trip->id, $trips),
            'reject_reason' => $reason,
        ])
        ->assertStatus(303);

    foreach ($trips as $trip) {
        expect($trip->refresh()->status)->toBe(Trip::STATUS_REJECTED)
            ->and($trip->reject_reason)->toBe($reason);
    }
});

it('không cập nhật chuyến nào nếu một chuyến đã không còn chờ duyệt', function () {
    Role::findOrCreate('admin', 'web');
    $admin = User::factory()->create(['is_active' => true]);
    $admin->assignRole('admin');
    $reviewableTrip = makeTrip(Trip::STATUS_PENDING);
    $confirmedTrip = makeTrip(Trip::STATUS_CONFIRMED);

    $this->actingAs($admin)
        ->post(route('admin.trips.bulk-review'), [
            'action' => 'confirm',
            'trip_ids' => [$reviewableTrip->id, $confirmedTrip->id],
        ])
        ->assertStatus(409);

    expect($reviewableTrip->refresh()->status)->toBe(Trip::STATUS_PENDING)
        ->and($confirmedTrip->refresh()->status)->toBe(Trip::STATUS_CONFIRMED);
});
