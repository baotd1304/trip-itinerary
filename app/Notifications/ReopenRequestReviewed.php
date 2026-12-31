<?php

namespace App\Notifications;

use App\Models\TripReopenRequest;
use App\Notifications\Concerns\SendsWebPush;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use NotificationChannels\WebPush\WebPushChannel;

class ReopenRequestReviewed extends Notification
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
        return ['mail', 'database', WebPushChannel::class];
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
        $approved = $this->request->status === TripReopenRequest::STATUS_APPROVED;
        $this->request->loadMissing('trip');

        return [
            'type' => $approved ? 'reopen_request_approved' : 'reopen_request_rejected',
            'title_key' => $approved
                ? 'notifications.trip.reopenApproved'
                : 'notifications.trip.reopenRejected',
            'title_params' => $this->tripDayParams($this->request->trip),
            'details' => $this->request->review_note,
            'url' => route('client.trips.index'),
        ];
    }
}
