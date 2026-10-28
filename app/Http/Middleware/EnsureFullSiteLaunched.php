<?php

namespace App\Http\Middleware;

use App\Support\Preview;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** Hides unfinished sections until LAUNCH_FULL_SITE=true — no half-empty pages (§5.5). Previewers see everything. */
class EnsureFullSiteLaunched
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! config('omnispace.full_site') && ! Preview::active()) {
            return redirect()->route('home');
        }

        return $next($request);
    }
}
