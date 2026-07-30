<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'scientific_name',
        'price',
        'old_price',
        'stock',
        'light_requirement',
        'image',
        'description',
        'care_note',
        'is_best_seller',
        'is_featured',
        'is_new',
    ];

    protected $casts = [
        'price' => 'integer',
        'old_price' => 'integer',
        'stock' => 'integer',
        'is_best_seller' => 'boolean',
        'is_featured' => 'boolean',
        'is_new' => 'boolean',
    ];
}
