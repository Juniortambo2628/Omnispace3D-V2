<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CaseStudy extends Model
{
    protected $guarded = [];

    protected $casts = [
        'metrics' => 'array',
        'delivery_steps' => 'array',
        'is_lead' => 'boolean',
        'is_featured' => 'boolean',
        'testimonial_cleared' => 'boolean',
        'permission_on_file' => 'boolean',
        'published_at' => 'datetime',
    ];

    /** Live on the site: published, dated, and client permission on file (§8.1). */
    public function scopePublished(Builder $query): Builder
    {
        return $query->where('permission_on_file', true)
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now());
    }

    public function sectors(): BelongsToMany
    {
        return $this->belongsToMany(Sector::class);
    }

    public function services(): BelongsToMany
    {
        return $this->belongsToMany(Service::class);
    }

    public function images(): HasMany
    {
        return $this->hasMany(CaseStudyImage::class)->orderBy('sort');
    }

    /** Testimonial only renders once cleared (§8.4). */
    public function publicTestimonial(): ?array
    {
        if (! $this->testimonial_cleared || ! $this->testimonial) {
            return null;
        }

        return ['quote' => $this->testimonial, 'attribution' => $this->testimonial_attribution];
    }
}
