<?php

namespace App\Actions\Auth;

use App\Services\AuthService;

class ForgotPasswordAction
{
    public function __construct(protected AuthService $authService)
    {
    }

    public function handle(string $email): array
    {
        return $this->authService->forgotPassword($email);
    }

    public function asAction(string $email): array
    {
        return $this->handle($email);
    }
}
