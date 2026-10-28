<?php

namespace App\Models;

use App\Support\Preview;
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

    /** What this visitor may see: everything for previewers, published cases for the public. */
    public function scopeViewable(Builder $query): Builder
    {
        return Preview::active() ? $query : $query->published();
    }

    /** Shown as a "Draft" label in preview, so a client demo never mistakes a draft for live. */
    public function getIsDraftAttribute(): bool
    {
        return ! ($this->permission_on_file && $this->published_at && $this->published_at->lte(now()));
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
