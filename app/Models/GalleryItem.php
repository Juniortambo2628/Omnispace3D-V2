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

    /** Each work type points to the service door that sells it (§6.3: gallery and cases cross-link). */
    public const SERVICE_FOR = [
        'structures-tents' => 'event-infrastructure-at-scale',
        'av-staging' => 'technical-production-av',
        'decor-furnishing' => 'event-management-production',
        'exhibitions-stands' => 'exhibitions-custom-stands',
        'site-services' => 'event-infrastructure-at-scale',
    ];

    protected $guarded = [];

    protected $casts = ['published' => 'boolean'];

    public function caseStudy(): BelongsTo
    {
        return $this->belongsTo(CaseStudy::class);
    }
}
