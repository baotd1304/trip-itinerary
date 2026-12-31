<?php

namespace App\Notifications;

use Illuminate\Notifications\Notification;
use NotificationChannels\WebPush\WebPushChannel;
use NotificationChannels\WebPush\WebPushMessage;

class TestPushNotification extends Notification
{
    public function via(object $notifiable): array
    {
        return [WebPushChannel::class];
    }

    public function toWebPush(object $notifiable, object $notification): WebPushMessage
    {
        $locale = is_string($notifiable->locale ?? null)
            ? $notifiable->locale
            : 'vi';

        app()->setLocale(in_array($locale, ['vi', 'en', 'th'], true) ? $locale : 'vi');

        return (new WebPushMessage)
            ->title(config('app.name', 'Trip Iti'))
            ->body(__('push.test.body'))
            ->icon('/icons/icon-192.png')
            ->badge('/icons/icon-192.png')
            ->data(['url' => route('profile.edit')])
            ->tag('trip-iti-test');
    }
}
