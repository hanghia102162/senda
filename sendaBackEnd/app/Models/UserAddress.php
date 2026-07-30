<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserAddress extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'recipient_name',
        'phone',
        'city',
        'district',
        'ward',
        'street',
        'is_default',
    ];

    protected $casts = [
        'is_default' => 'boolean',
    ];
}
