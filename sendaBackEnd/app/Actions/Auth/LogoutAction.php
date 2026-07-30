<?php

namespace App\Actions\Auth;

use App\Models\User;
use App\Services\AuthService;

class LogoutAction
{
    public function __construct(protected AuthService $authService)
    {
    }

    public function handle(?User $user): array
    {
        return $this->authService->logout($user);
    }

    public function asAction(?User $user): array
    {
        return $this->handle($user);
    }
}
