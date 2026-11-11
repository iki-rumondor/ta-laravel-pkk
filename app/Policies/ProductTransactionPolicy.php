<?php

namespace App\Policies;

use App\Models\ProductTransaction;
use App\Models\User;

class ProductTransactionPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, ProductTransaction $transaction): bool
    {
        return $user->isAdmin() ||
            $user->id === $transaction->user_id ||
            ($user->shop && $user->shop->id === $transaction->product->shop_id);
    }

    public function uploadProof(User $user, ProductTransaction $transaction): bool
    {
        return $user->id === $transaction->user_id;
    }

    public function updateStatus(User $user, ProductTransaction $transaction): bool
    {
        return $user->isAdmin() || ($user->shop && $user->shop->id === $transaction->product->shop_id);
    }

    public function disburse(User $user): bool
    {
        return $user->isAdmin();
    }

    public function delete(User $user, ProductTransaction $transaction): bool
    {
        return $user->isAdmin();
    }

    public function deleteAny(User $user): bool
    {
        return $user->isAdmin();
    }
}
