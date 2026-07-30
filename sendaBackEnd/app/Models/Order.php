<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_code',
        'user_id',
        'recipient_name',
        'phone',
        'city',
        'district',
        'ward',
        'street',
        'notes',
        'payment_method',
        'payment_status',
        'order_status',
        'subtotal',
        'shipping_fee',
        'env_fee',
        'discount',
        'final_total',
    ];

    protected $casts = [
        'subtotal' => 'integer',
        'shipping_fee' => 'integer',
        'env_fee' => 'integer',
        'discount' => 'integer',
        'final_total' => 'integer',
    ];
}
