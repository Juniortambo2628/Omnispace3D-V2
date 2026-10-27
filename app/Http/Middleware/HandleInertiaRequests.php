<?php

namespace App\Http\Middleware;

use App\Models\Setting;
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
                'fullSite' => (bool) config('omnispace.full_site'),
                'address' => Setting::get('address'),
                'email' => Setting::get('email'),
                'phones' => Setting::get('phones', []),
                'memberships' => Setting::get('memberships', []),
                'turnstileSiteKey' => config('omnispace.turnstile_site_key'),
            ],
            'flash' => fn () => ['success' => $request->session()->get('success')],
        ];
    }
}
