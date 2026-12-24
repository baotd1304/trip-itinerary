<?php

test('returns a successful response', function () {
    $response = $this->get(route('home'));

    $response->assertOk();
});

test('the app exposes its PWA manifest and service worker', function () {
    $manifest = json_decode(file_get_contents(public_path('manifest.webmanifest')), true);

    expect($manifest)
        ->toBeArray()
        ->toHaveKey('start_url', '/')
        ->toHaveKey('display', 'standalone');

    expect(file_exists(public_path('sw.js')))->toBeTrue();
    expect(file_exists(public_path('icons/icon-192.png')))->toBeTrue();
    expect(file_exists(public_path('icons/icon-512.png')))->toBeTrue();
    expect(file_exists(public_path('icons/icon-maskable-512.png')))->toBeTrue();
});
