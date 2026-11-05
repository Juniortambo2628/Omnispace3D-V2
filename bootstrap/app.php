<?php

use App\Http\Middleware\EnsureFullSiteLaunched;
use App\Http\Middleware\NoIndexPreview;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\RememberLook;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->web(append: [RememberLook::class, HandleInertiaRequests::class, NoIndexPreview::class]);
        $middleware->alias(['launch' => EnsureFullSiteLaunched::class]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
