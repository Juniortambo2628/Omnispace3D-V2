<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class ClientLogo extends Model
{
    protected $guarded = [];

    protected $casts = [
        'permission_on_file' => 'boolean',
        'is_un_agency' => 'boolean',
    ];

    /** Standing rule 2 + §8.3: written permission, and no UN emblems on the wall. */
    public function scopeOnWall(Builder $query): Builder
    {
        return $query->where('permission_on_file', true)
            ->where('is_un_agency', false)
            ->whereNotNull('logo')
            ->orderBy('sort');
    }
}
