<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'subtitle',
        'category',
        'excerpt',
        'image',
        'read_time',
        'author_name',
        'author_avatar',
        'author_role',
        'content_blocks',
        'published_at',
    ];

    protected $casts = [
        'read_time' => 'integer',
        'content_blocks' => 'array',
        'published_at' => 'datetime',
    ];
}
