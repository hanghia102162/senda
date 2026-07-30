<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Coupon extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'type',
        'value',
        'min_order_value',
        'max_discount',
        'expires_at',
        'status',
    ];

    protected $casts = [
        'value' => 'integer',
        'min_order_value' => 'integer',
        'max_discount' => 'integer',
        'expires_at' => 'datetime',
    ];
}
