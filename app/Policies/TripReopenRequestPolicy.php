<?php

namespace App\Policies;

use App\Models\TripReopenRequest;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class TripReopenRequestPolicy
{
    private const PERMISSIONS = [
        'view' => 'trip-reopen-requests.view',
        'review' => 'trip-reopen-requests.review',
        'cancel' => 'trip-reopen-requests.cancel',
    ];

    public function before(User $user, string $ability): Response|bool|null
    {
        if (! $user->is_active) {
            return Response::deny('trip.policy.inactiveUser');
        }

        return $user->hasRole('admin') ? true : null;
    }

    private function hasPermission(User $user, string $ability): bool
    {
        return isset(self::PERMISSIONS[$ability])
            && $user->can(self::PERMISSIONS[$ability]);
    }

    public function view(User $user, TripReopenRequest $request): Response
    {
        if (! $this->hasPermission($user, 'view')) {
            return Response::deny('trip.policy.permissionDenied');
        }

        return $request->requested_by === $user->id
            || $request->trip->advisor_id === $user->id
            ? Response::allow()
            : Response::deny('trip.policy.requestNotVisible');
    }

    public function review(User $user, TripReopenRequest $request): Response
    {
        if (! $this->hasPermission($user, 'review')) {
            return Response::deny('trip.policy.permissionDenied');
        }

        if ($request->trip->advisor_id !== $user->id) {
            return Response::deny('trip.policy.notTripAdvisor');
        }

        return $request->isPending()
            ? Response::allow()
            : Response::deny('trip.policy.requestNotPending');
    }

    public function cancel(User $user, TripReopenRequest $request): Response
    {
        if (! $this->hasPermission($user, 'cancel')) {
            return Response::deny('trip.policy.permissionDenied');
        }

        if ($request->requested_by !== $user->id) {
            return Response::deny('trip.policy.notRequestOwner');
        }

        return $request->isPending()
            ? Response::allow()
            : Response::deny('trip.policy.requestNotPending');
    }
}
