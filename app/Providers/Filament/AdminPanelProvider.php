<?php

namespace App\Providers\Filament;

use Filament\FontProviders\LocalFontProvider;
use Filament\Http\Middleware\Authenticate;
use Filament\Http\Middleware\AuthenticateSession;
use Filament\Http\Middleware\DisableBladeIconComponents;
use Filament\Http\Middleware\DispatchServingFilamentEvent;
use Filament\Navigation\NavigationGroup;
use Filament\Navigation\NavigationItem;
use Filament\Pages\Dashboard;
use Filament\Panel;
use Filament\PanelProvider;
use Filament\Support\Colors\Color;
use Filament\Support\Icons\Heroicon;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken;
use Illuminate\Routing\Middleware\SubstituteBindings;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\View\Middleware\ShareErrorsFromSession;

class AdminPanelProvider extends PanelProvider
{
    public function panel(Panel $panel): Panel
    {
        return $panel
            ->default()
            ->id('admin')
            ->path('admin')
            ->viteTheme('resources/css/filament/admin/theme.css')
            ->login()
            // Branding — the same system as the public site.
            ->brandName('OmniSpace 3D')
            ->brandLogo(asset('brand/logo-horizontal.svg'))
            ->darkModeBrandLogo(asset('brand/logo-horizontal-white.svg'))
            ->brandLogoHeight('2.1rem')
            ->favicon(asset('favicon.svg'))
            ->font('Instrument Sans Variable', provider: LocalFontProvider::class) // bundled in theme.css
            ->colors([
                // Brand teal #0A9696 at 500 (accents, focus rings); 600 is a hair deeper (#087F7F)
                // so white button text meets WCAG AA 4.5:1 — Filament picks button shades by contrast.
                'primary' => [
                    50 => 'oklch(0.972 0.011 196.98)', // #EEF8F8
                    100 => 'oklch(0.936 0.027 193.88)', // #D6F0EF
                    200 => 'oklch(0.874 0.052 193.20)', // #AFE1DF
                    300 => 'oklch(0.773 0.087 192.70)', // #6CC7C4
                    400 => 'oklch(0.683 0.113 192.60)', // #19AFAC
                    500 => 'oklch(0.610 0.103 194.80)', // #0A9696
                    600 => 'oklch(0.541 0.091 194.80)', // #087F7F
                    700 => 'oklch(0.479 0.080 194.81)', // #076B6B
                    800 => 'oklch(0.424 0.070 194.83)', // #075A5A
                    900 => 'oklch(0.375 0.061 194.87)', // #084B4B
                    950 => 'oklch(0.263 0.042 194.88)', // #032B2B
                ],
                'gray' => Color::Slate,
                'warning' => Color::Amber,
            ])
            ->navigationGroups([
                NavigationGroup::make('Proof'),
                NavigationGroup::make('Pages'),
                NavigationGroup::make('Inbox'),
                NavigationGroup::make('Settings'),
            ])
            ->navigationItems([
                NavigationItem::make('View website')
                    ->url('/', shouldOpenInNewTab: true)
                    ->icon(Heroicon::OutlinedArrowTopRightOnSquare)
                    ->group('Settings')
                    ->sort(9),
            ])
            ->sidebarCollapsibleOnDesktop()
            ->unsavedChangesAlerts()
            ->discoverResources(in: app_path('Filament/Resources'), for: 'App\Filament\Resources')
            ->discoverPages(in: app_path('Filament/Pages'), for: 'App\Filament\Pages')
            ->pages([
                Dashboard::class,
            ])
            ->discoverWidgets(in: app_path('Filament/Widgets'), for: 'App\Filament\Widgets')
            ->widgets([]) // App\Filament\Widgets: launch readiness, checklist, latest enquiries
            ->middleware([
                EncryptCookies::class,
                AddQueuedCookiesToResponse::class,
                StartSession::class,
                AuthenticateSession::class,
                ShareErrorsFromSession::class,
                VerifyCsrfToken::class,
                SubstituteBindings::class,
                DisableBladeIconComponents::class,
                DispatchServingFilamentEvent::class,
            ])
            ->authMiddleware([
                Authenticate::class,
            ]);
    }
}
