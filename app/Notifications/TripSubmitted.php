<?php

namespace App\Notifications;

use App\Models\Trip;
use App\Notifications\Concerns\SendsWebPush;
use Illuminate\Notifications\Notification;
use NotificationChannels\WebPush\WebPushChannel;

class TripSubmitted extends Notification
{
    use SendsWebPush;

    public function __construct(private readonly Trip $trip) {}

    /**
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database', WebPushChannel::class];
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'trip_submitted',
            'title_key' => 'notifications.trip.submitted',
            'title_params' => $this->tripDayParams($this->trip),
            'url' => route('client.trips.index', ['status' => Trip::STATUS_PENDING]),
        ];
    }
}
