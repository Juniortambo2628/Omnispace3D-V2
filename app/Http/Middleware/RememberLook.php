<?php

namespace App\Http\Middleware;

use App\Support\Look;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** Stores a valid `?look=` in the session so the chosen colour look follows the visitor between pages. */
class RememberLook
{
    public function handle(Request $request, Closure $next): Response
    {
        $look = $request->query('look');

        if (in_array($look, Look::LOOKS, true)) {
            $request->session()->put(Look::SESSION_KEY, $look);
        }

        return $next($request);
    }
}
