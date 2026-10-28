<?php

namespace App\Http\Middleware;

use App\Support\Preview;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** Preview pages carry draft content — keep them out of search engines and shared caches. */
class NoIndexPreview
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        if (Preview::active()) {
            $response->headers->set('X-Robots-Tag', 'noindex, nofollow');
            $response->headers->set('Cache-Control', 'private, no-store');
        }

        return $response;
    }
}
