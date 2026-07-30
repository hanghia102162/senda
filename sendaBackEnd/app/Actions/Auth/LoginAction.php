<?php

namespace App\Actions\Auth;

use App\Services\AuthService;

class LoginAction
{
    public function __construct(protected AuthService $authService)
    {
    }

    public function handle(array $credentials): array
    {
        return $this->authService->login($credentials);
    }

    public function asAction(array $credentials): array
    {
        return $this->handle($credentials);
    }
}
