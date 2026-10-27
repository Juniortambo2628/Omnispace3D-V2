<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Stat extends Model
{
    protected $guarded = [];

    protected $casts = ['verified' => 'boolean'];

    /** Claim discipline (§2.3): unverified tiles never render. */
    public function scopeVisible(Builder $query): Builder
    {
        return $query->where('verified', true)->orderBy('sort');
    }
}
