<?php

test('returns a successful response', function () {
    $response = $this->get(route('home'));

    $response->assertOk();
});

test('the app exposes its PWA manifest and service worker', function () {
    $manifest = json_decode(file_get_contents(public_path('manifest.webmanifest')), true);
    $serviceWorker = file_get_contents(public_path('sw.js'));
    $offlinePage = file_get_contents(public_path('offline.html'));

    expect($manifest)
        ->toBeArray()
        ->toHaveKey('start_url', '/')
        ->toHaveKey('display', 'standalone');
    expect($serviceWorker)->toContain('networkFirstNavigation');
    expect($serviceWorker)->toContain("request.method !== 'GET'");
    expect($offlinePage)->toContain("'vi'");
    expect($offlinePage)->toContain("'en'");
    expect($offlinePage)->toContain("'th'");
    expect($offlinePage)->toContain('app_locale');

    expect(file_exists(public_path('sw.js')))->toBeTrue();
    expect(file_exists(public_path('offline.html')))->toBeTrue();
    expect(file_exists(public_path('icons/icon-192.png')))->toBeTrue();
    expect(file_exists(public_path('icons/icon-512.png')))->toBeTrue();
    expect(file_exists(public_path('icons/icon-maskable-512.png')))->toBeTrue();
});
