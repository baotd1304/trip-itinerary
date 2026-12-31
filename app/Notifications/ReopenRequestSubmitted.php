<?php

namespace App\Notifications;

use App\Models\TripReopenRequest;
use App\Notifications\Concerns\SendsWebPush;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use NotificationChannels\WebPush\WebPushChannel;

class ReopenRequestSubmitted extends Notification
{
    use Queueable, SendsWebPush;

    /**
     * Create a new notification instance.
     */
    public function __construct(private readonly TripReopenRequest $request) {}

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database', 'mail', WebPushChannel::class];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->line('The introduction to the notification.')
            ->action('Notification Action', url('/'))
            ->line('Thank you for using our application!');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        $this->request->loadMissing('trip');

        return [
            'type' => 'reopen_request_submitted',
            'title_key' => 'notifications.trip.reopenSubmitted',
            'title_params' => $this->tripDayParams($this->request->trip),
            'details' => $this->request->reason,
            'url' => route('client.trips.index'),
        ];
    }
}
