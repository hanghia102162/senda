<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Nette\Schema\Message;
use PHPUnit\Metadata\Metadata;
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
}
