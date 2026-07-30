<?php

namespace App\Actions\Auth;

use App\Services\AuthService;

class RegisterAction
{
    public function __construct(protected AuthService $authService)
    {
    }

    public function handle(array $data): array
    {
        return $this->authService->register($data);
    }

    public function asAction(array $data): array
    {
        return $this->handle($data);
    }
}
