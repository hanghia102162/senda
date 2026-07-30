<?php

namespace App\Services;

use App\Mail\welcomail;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;
use Exception;

class AuthService
{
    /**
     * Handle user authentication & Passport token creation.
     */
    public function login(array $credentials): array
    {
        if (!Auth::attempt(['email' => $credentials['email'], 'password' => $credentials['password']])) {
            throw ValidationException::withMessages([
                'email' => ['Email hoặc mật khẩu không đúng.'],
            ]);
        }

        /** @var User $user */
        $user = Auth::user();
        $token = $user->createToken('auth_token')->accessToken;

        return [
            'message' => 'Đăng nhập thành công.',
            'metadata' => [
                'access_token' => $token,
                'user' => $user,
            ],
        ];
    }

    /**
     * Handle new user creation.
     */
    public function register(array $data): array
    {
        $user = User::create([
            'name' => $data['fullname'] ?? $data['name'] ?? 'User',
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
        ]);

        return [
            'message' => 'Create account complete!',
            'metadata' => [
                'user' => $user,
            ],
        ];
    }

    /**
     * Handle user token revocation.
     */
    public function logout(?User $user): array
    {
        if ($user && $user->token()) {
            $user->token()->revoke();
        }

        return [
            'message' => 'logout complete!',
        ];
    }

    /**
     * Generate OTP and send email.
     */
    public function forgotPassword(string $email): array
    {
        $user = User::where('email', $email)->first();

        if (!$user) {
            throw ValidationException::withMessages([
                'email' => ['Email không tồn tại!'],
            ]);
        }

        $otp = random_int(100000, 999999);
        $user->otp = (string) $otp;
        $user->otp_expired_at = now()->addMinutes(5);
        $user->save();

        try {
            Mail::to($user->email)->send(new welcomail($otp));
        } catch (\Throwable $e) {
            Log::error('Lỗi khi gửi mail OTP: ' . $e->getMessage());
            throw new Exception('Không thể gửi email OTP (' . $e->getMessage() . '). Vui lòng kiểm tra lại cấu hình mail.', 500);
        }

        return [
            'message' => 'Đã gửi OTP về email.',
            'metadata' => [
                'email' => $user->email,
            ],
        ];
    }

    /**
     * Verify OTP and reset password.
     */
    public function resetPassword(array $data): array
    {
        $user = User::where('email', $data['email'])->first();

        if (!$user) {
            throw ValidationException::withMessages([
                'email' => ['Email không tồn tại'],
            ]);
        }

        if ($user->otp != $data['otp']) {
            throw ValidationException::withMessages([
                'otp' => ['OTP không đúng'],
            ]);
        }

        if ($user->otp_expired_at && now()->greaterThan($user->otp_expired_at)) {
            throw ValidationException::withMessages([
                'otp' => ['OTP đã hết hạn'],
            ]);
        }

        $user->password = Hash::make($data['password']);
        $user->otp = null;
        $user->otp_expired_at = null;
        $user->save();

        return [
            'message' => 'Đổi mật khẩu thành công',
        ];
    }
}
