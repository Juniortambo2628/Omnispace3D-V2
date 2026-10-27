<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Enquiry extends Model
{
    public const ROUTES = [
        'new-business' => 'New business',
        'general' => 'General',
        'careers' => 'Careers',
    ];

    protected $guarded = [];

    protected $casts = ['handled_at' => 'datetime'];
}
