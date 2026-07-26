<?php

namespace App\Policies;

use App\Models\PkkActivity;
use App\Models\User;

class PkkActivityPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, PkkActivity $activity): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return $user->isAdmin();
    }

    public function update(User $user, PkkActivity $activity): bool
    {
        return $user->isAdmin();
    }

    public function attend(User $user): bool
    {
        return $user->isKader() || $user->isAdmin();
    }

    public function approveAttendance(User $user): bool
    {
        return $user->isAdmin();
    }

    public function delete(User $user, PkkActivity $activity): bool
    {
        return $user->isAdmin();
    }
}
