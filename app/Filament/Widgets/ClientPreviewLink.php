<?php

namespace App\Filament\Widgets;

use Filament\Widgets\Widget;
use Illuminate\Support\Facades\URL;

/**
 * Makes a signed, expiring link that lets a client see the full site and draft cases,
 * with a disclaimer bar and noindex — no admin account needed.
 */
class ClientPreviewLink extends Widget
{
    protected static ?int $sort = 3;

    protected string $view = 'filament.widgets.client-preview-link';

    protected int|string|array $columnSpan = 'full';

    public ?string $url = null;

    public ?string $expiresOn = null;

    public int $days = 14;

    public function createLink(): void
    {
        $days = max(1, min(30, $this->days));
        $expires = now()->addDays($days);

        // Signed on the path only, so proxies or http/https differences can't break the link.
        $this->url = url(URL::temporarySignedRoute('preview.start', $expires, absolute: false));
        $this->expiresOn = $expires->format('j M Y, H:i');
    }
}
