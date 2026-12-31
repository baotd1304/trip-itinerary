<?php

namespace App\Notifications\Concerns;

use App\Models\Trip;
use NotificationChannels\WebPush\WebPushMessage;

trait SendsWebPush
{
    protected function tripDayParams(Trip $trip): array
    {
        $day = $trip->day?->format('d/m/Y');

        return [
            'id' => $trip->id,
            'day' => $day ?? '',
        ];
    }

    public function toWebPush(object $notifiable, object $notification): WebPushMessage
    {
        $locale = is_string($notifiable->locale ?? null)
            ? $notifiable->locale
            : 'vi';

        app()->setLocale(in_array($locale, ['vi', 'en', 'th'], true) ? $locale : 'vi');

        $data = $this->toArray($notifiable);
        $titleKey = is_string($data['title_key'] ?? null) ? $data['title_key'] : null;
        $titleParams = is_array($data['title_params'] ?? null) ? $data['title_params'] : [];
        $title = $titleKey
            ? __($titleKey, $titleParams)
            : config('app.name', 'Trip Iti');

        $body = is_string($data['details'] ?? null)
            ? $data['details']
            : $title;

        return (new WebPushMessage)
            ->title($title)
            ->body($body)
            ->icon('/icons/icon-192.png')
            ->badge('/icons/icon-192.png')
            ->tag((string) ($data['type'] ?? 'trip-iti'))
            ->data([
                'url' => $data['url'] ?? '/',
                'notificationId' => $notification->id ?? null,
            ]);
    }
}
