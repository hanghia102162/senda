<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\ResetRequest;
use App\Mail\welcomail;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Nette\Schema\Message;
use PHPUnit\Metadata\Metadata;
use Response;
use Symfony\Component\HttpKernel\Event\ResponseEvent;

class AuthController extends Controller
{
    public function login(LoginRequest $request)
    {
        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json([
                'message' => 'Email hoặc mật khẩu không đúng.',
            ], 401);
        }
        $user = Auth::user();

        $token = $user->createToken('auth_token')->accessToken;

        return response()->json([
            'message' => 'Đăng nhập thành công.',
            'metadata' => [
                            'access_token' => $token,
                            'user' => $user]
            ]);
    }
    public function logout(Request $request){
        $request->user()->token()->revoke();
        return response()->json([
            'message' => "logout complete!"
        ]);
    }
    public function register(Request $request)
{
    if ($request->password !== $request->confirmPassword) {
        return response()->json([
            'message' => 'Password != Confirm Password'
        ], 422);
    }
    
    $user = User::create([
        'name' => $request->fullname,
        'email' => $request->email,
        'password' => Hash::make($request->password),
    ]);

    return response()->json([
        'message' => 'Create account complete!',
        'metadata' => [
            'user' => $user,
        ],
    ]);
}
    public function forgotPassword(Request $request)
    {
        $request->validate([
            'email' => ['required', 'email'],
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json([
                'message' => 'Email không tồn tại!'
            ], 404);
        }

        $otp = random_int(100000, 999999);

        $user->otp = $otp;
        $user->otp_expired_at = now()->addMinutes(5);
        $user->save();

        Mail::to($user->email)->send(new welcomail($otp));

        return response()->json([
            'message' => 'Đã gửi OTP về email.',
            'metadata' => [
                'email' => $user->email,
            ]
        ]);
}
    public function resetPassword(ResetRequest $request){
        $user = User::where('email', $request->email)->first();
        if (!$user) {
            return response()->json([
            'message' => 'Email không tồn tại'
        ],404);
        }

        if ($user->otp != $request->otp) {
            return response()->json([
                'message' => 'OTP không đúng'
            ],400);
        }

        if (now()->greaterThan($user->otp_expired_at)) {
            return response()->json([
                'message' => 'OTP đã hết hạn'
            ],400);
        }
        $user->password = Hash::make($request->password);
        $user->otp = null;
        $user->otp_expired_at = null;

        $user->save();
        return response()->json([
            'message' => 'Đổi mật khẩu thành công'
            ]);
    } 
}
