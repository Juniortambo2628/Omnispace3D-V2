<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GalleryItem extends Model
{
    /** Work types from Blueprint §6.3. */
    public const CATEGORIES = [
        'structures-tents' => 'Structures & tents',
        'av-staging' => 'AV & staging',
        'decor-furnishing' => 'Décor & furnishing',
        'exhibitions-stands' => 'Exhibitions & stands',
        'site-services' => 'Site services',
    ];

    protected $guarded = [];

    protected $casts = ['published' => 'boolean'];

    public function caseStudy(): BelongsTo
    {
        return $this->belongsTo(CaseStudy::class);
    }
}
