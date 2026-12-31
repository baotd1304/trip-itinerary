<?php

use App\Models\Trip;
use App\Models\User;
use App\Notifications\TestPushNotification;
use App\Notifications\TripReviewed;

test('profile page is displayed', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->get(route('profile.edit'));

    $response->assertOk();
});

test('profile information can be updated', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->patch(route('profile.update'), [
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('profile.edit'));

    $user->refresh();

    expect($user->name)->toBe('Test User');
    expect($user->email)->toBe('test@example.com');
    expect($user->email_verified_at)->toBeNull();
});

test('email verification status is unchanged when the email address is unchanged', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->patch(route('profile.update'), [
            'name' => 'Test User',
            'email' => $user->email,
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('profile.edit'));

    expect($user->refresh()->email_verified_at)->not->toBeNull();
});

test('user can delete their account', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->delete(route('profile.destroy'), [
            'password' => 'password',
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('home'));

    $this->assertGuest();
    expect($user->fresh())->toBeNull();
});

test('correct password must be provided to delete account', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->from(route('profile.edit'))
        ->delete(route('profile.destroy'), [
            'password' => 'wrong-password',
        ]);

    $response
        ->assertSessionHasErrors('password')
        ->assertRedirect(route('profile.edit'));

    expect($user->fresh())->not->toBeNull();
});

test('a push subscription can be enabled and disabled', function () {
    $user = User::factory()->create();
    $endpoint = 'https://push.example.test/subscription/'.uniqid();

    $this->actingAs($user)
        ->postJson(route('push-subscriptions.store'), [
            'endpoint' => $endpoint,
            'keys' => [
                'p256dh' => 'public-key',
                'auth' => 'auth-token',
            ],
            'contentEncoding' => 'aes128gcm',
        ])
        ->assertSuccessful()
        ->assertJson(['enabled' => true]);

    expect($user->pushSubscriptions()->where('endpoint', $endpoint)->exists())->toBeTrue();

    $this->actingAs($user)
        ->deleteJson(route('push-subscriptions.destroy'), [
            'endpoint' => $endpoint,
        ])
        ->assertSuccessful()
        ->assertJson(['enabled' => false]);

    expect($user->pushSubscriptions()->where('endpoint', $endpoint)->exists())->toBeFalse();
});

test('a push test notification can be requested', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->postJson(route('push-subscriptions.test'))
        ->assertSuccessful()
        ->assertJson(['sent' => true]);
});

test('push notification text follows the application locale', function () {
    $notification = new TestPushNotification;
    $user = User::factory()->create(['locale' => 'vi']);

    expect($notification->toWebPush($user, $notification)->toArray()['body'])
        ->toBe('Thông báo đẩy đã hoạt động.');

    $user->update(['locale' => 'th']);

    expect($notification->toWebPush($user, $notification)->toArray()['body'])
        ->toBe('การแจ้งเตือนแบบพุชใช้งานได้แล้ว');
});

test('existing notification payload uses the notifiable locale', function () {
    $trip = new Trip;
    $trip->id = 42;
    $trip->status = Trip::STATUS_CONFIRMED;
    $trip->day = '2026-12-29';

    $notification = new TripReviewed($trip);
    $user = User::factory()->create(['locale' => 'vi']);

    expect($notification->toWebPush($user, $notification)->toArray()['title'])
        ->toBe('Chuyến #42 ngày 29/12/2026 đã được xác nhận.');

    $user->update(['locale' => 'th']);

    expect($notification->toWebPush($user, $notification)->toArray()['title'])
        ->toBe('ยืนยันการเดินทาง #42 วันที่ 29/12/2026 แล้ว');

    $user->update(['locale' => 'en']);

    expect($notification->toWebPush($user, $notification)->toArray()['title'])
        ->toBe('Trip #42 on 29/12/2026 was confirmed.');
});

test('changing locale updates the authenticated user', function () {
    $user = User::factory()->create(['locale' => 'vi']);

    $this->actingAs($user)
        ->post(route('locale.switch'), ['locale' => 'th'])
        ->assertRedirect();

    expect($user->refresh()->locale)->toBe('th');
});
