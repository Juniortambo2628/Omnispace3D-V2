<?php

namespace App\Http\Middleware;

use App\Models\Setting;
use App\Support\Look;
use App\Support\Preview;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'site' => fn () => [
                // Editors and clients with a preview link see the whole site, drafts included,
                // while the public still gets interim mode; `preview` ('editor'|'client') drives the banner.
                'fullSite' => (bool) config('omnispace.full_site') || Preview::active(),
                'preview' => Preview::mode(),
                'launched' => (bool) config('omnispace.full_site'),
                'look' => Look::current(),
                'address' => Setting::get('address'),
                'email' => Setting::get('email'),
                'phones' => Setting::get('phones', []),
                'memberships' => Setting::get('memberships', []),
                'socials' => Setting::get('socials', []),
                'turnstileSiteKey' => config('omnispace.turnstile_site_key'),
            ],
            'flash' => fn () => ['success' => $request->session()->get('success')],
        ];
    }
}
