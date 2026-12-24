<?php

namespace App\Policies;

use App\Models\Trip;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class TripPolicy
{
    private const PERMISSIONS = [
        'viewAny' => 'trips.view-any',
        'view' => 'trips.view',
        'create' => 'trips.create',
        'update' => 'trips.update',
        'delete' => 'trips.delete',
        'requestReopen' => 'trips.request-reopen',
        'reviewReopen' => 'trips.review-reopen',
        'review' => 'trips.review',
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

    public function viewAny(User $user): Response
    {
        return $this->hasPermission($user, 'viewAny')
            ? Response::allow()
            : Response::deny('trip.policy.permissionDenied');
    }

    public function view(User $user, Trip $trip): Response
    {
        if (! $this->hasPermission($user, 'view')) {
            return Response::deny('trip.policy.permissionDenied');
        }

        return $trip->driver_id === $user->id || $trip->advisor_id === $user->id
            ? Response::allow()
            : Response::deny('trip.policy.tripNotVisible');
    }

    public function create(User $user): Response
    {
        return $this->hasPermission($user, 'create')
            ? Response::allow()
            : Response::deny('trip.policy.permissionDenied');
    }

    public function update(User $user, Trip $trip): Response
    {
        if (! $this->hasPermission($user, 'update')) {
            return Response::deny('trip.policy.permissionDenied');
        }

        if ($trip->driver_id !== $user->id) {
            return Response::deny('trip.policy.notTripDriver');
        }

        return match ($trip->status) {
            Trip::STATUS_PENDING, Trip::STATUS_EDITING, Trip::STATUS_REJECTED => Response::allow(),
            Trip::STATUS_CONFIRMED => Response::deny(
                'trip.policy.confirmedTripCannotBeEdited'
            ),
            default => Response::deny('trip.policy.tripNotEditable'),
        };
    }

    public function delete(User $user, Trip $trip): Response
    {
        if (! $this->hasPermission($user, 'delete')) {
            return Response::deny('trip.policy.permissionDenied');
        }

        if ($trip->driver_id !== $user->id) {
            return Response::deny('trip.policy.notTripDriver');
        }

        if ($trip->status === Trip::STATUS_CONFIRMED) {
            return Response::deny('trip.policy.confirmedTripCannotBeDeleted');
        }

        return $trip->isDriverDeletable()
            ? Response::allow()
            : Response::deny('trip.policy.tripNotDeletable');
    }

    public function requestReopen(User $user, Trip $trip): Response
    {
        if (! $this->hasPermission($user, 'requestReopen')) {
            return Response::deny('trip.policy.permissionDenied');
        }

        if ($trip->driver_id !== $user->id) {
            return Response::deny('trip.policy.notTripDriver');
        }

        if (! $trip->canRequestReopen()) {
            return Response::deny('trip.policy.tripMustBeConfirmedToRequestReopen');
        }

        if ($trip->pendingReopenRequest) {
            return Response::deny('trip.policy.reopenRequestPending');
        }

        return Response::allow();
    }

    public function reviewReopen(User $user, Trip $trip): Response
    {
        if (! $this->hasPermission($user, 'reviewReopen')) {
            return Response::deny('trip.policy.permissionDenied');
        }

        return $trip->advisor_id === $user->id
            ? Response::allow()
            : Response::deny('trip.policy.notTripAdvisor');
    }

    public function review(User $user, Trip $trip): Response
    {
        if (! $this->hasPermission($user, 'review')) {
            return Response::deny('trip.policy.permissionDenied');
        }

        if ($trip->advisor_id !== $user->id) {
            return Response::deny('trip.policy.notTripAdvisor');
        }

        return $trip->isReviewable()
            ? Response::allow()
            : Response::deny('trip.policy.tripNotReviewable');
    }
}
