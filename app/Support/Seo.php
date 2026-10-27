<?php

namespace App\Support;

use App\Models\Setting;

/**
 * Server-rendered <head> data (Blueprint §6.7). Inertia SSR is unavailable on
 * shared cPanel, so title/meta/OG/JSON-LD are printed by app.blade.php.
 */
class Seo
{
    public const SUFFIX = 'OmniSpace 3D | End-to-End Event Production, Kenya';

    public static function meta(string $page, string $description, ?string $image = null, array $jsonLd = []): array
    {
        $title = $page === 'Home' ? self::SUFFIX : "{$page} — ".self::SUFFIX;

        return [
            'title' => $title,
            'description' => $description,
            'image' => $image ? url($image) : asset('og-card.jpg'),
            'canonical' => url()->current(),
            'jsonLd' => array_values(array_filter([self::organization(), ...$jsonLd])),
        ];
    }

    /** Organization schema with the Eldama Park record — never bare "Omnispace". */
    public static function organization(): array
    {
        $address = Setting::get('address', []);

        return array_filter([
            '@context' => 'https://schema.org',
            '@type' => 'Organization',
            'name' => 'OmniSpace 3D Events Ltd',
            'alternateName' => 'OmniSpace 3D',
            'slogan' => 'Your Space, Your Way',
            'url' => url('/'),
            'logo' => asset('logo.svg'),
            'email' => Setting::get('email'),
            'telephone' => Setting::get('phones', [])[0] ?? null,
            'foundingDate' => '2018-03-14',
            'address' => $address ? ['@type' => 'PostalAddress', ...$address] : null,
            'sameAs' => array_values(Setting::get('socials', [])),
        ]);
    }
}
