<?php

namespace App\Actions\Auth;

use App\Services\AuthService;

class ResetPasswordAction
{
    public function __construct(protected AuthService $authService)
    {
    }

    public function handle(array $data): array
    {
        return $this->authService->resetPassword($data);
    }

    public function asAction(array $data): array
    {
        return $this->handle($data);
    }
}
