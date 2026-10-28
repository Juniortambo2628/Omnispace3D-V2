<?php

namespace App\Filament\Widgets;

use App\Models\CaseStudy;
use App\Models\ClientLogo;
use App\Models\Enquiry;
use App\Models\GalleryItem;
use App\Models\Stat as StatTile;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

/** The proof the blueprint says the site must carry, counted against what's cleared to publish. */
class LaunchReadiness extends StatsOverviewWidget
{
    protected static ?int $sort = 1;

    protected ?string $heading = 'OmniSpace 3D at a glance';

    protected function getStats(): array
    {
        $cases = CaseStudy::count();
        $live = CaseStudy::published()->count();
        $stats = StatTile::count();
        $verified = StatTile::where('verified', true)->count();
        $new = Enquiry::whereNull('handled_at')->count();

        return [
            Stat::make('Case studies live', "{$live} / {$cases}")
                ->description($cases - $live ? ($cases - $live).' waiting on permission or a publish date' : 'All published')
                ->color($live === $cases ? 'success' : 'warning')
                ->url(route('filament.admin.resources.case-studies.index')),
            Stat::make('New enquiries', $new)
                ->description(Enquiry::where('created_at', '>=', now()->subDays(7))->count().' in the last 7 days')
                ->color($new ? 'warning' : 'gray')
                ->url(route('filament.admin.resources.enquiries.index')),
            Stat::make('Logos on the wall', ClientLogo::onWall()->count())
                ->description(ClientLogo::where('permission_on_file', false)->where('is_un_agency', false)->count().' awaiting written permission')
                ->url(route('filament.admin.resources.client-logos.index')),
            Stat::make('Stats verified', "{$verified} / {$stats}")
                ->description($stats - $verified ? 'Unverified figures stay hidden' : 'All verified')
                ->color($stats === $verified ? 'success' : 'gray')
                ->url(route('filament.admin.resources.stats.index')),
            Stat::make('Gallery photos', GalleryItem::where('published', true)->count())
                ->description('Real, credited event photography')
                ->url(route('filament.admin.resources.gallery-items.index')),
        ];
    }

    protected function getColumns(): int
    {
        return 5;
    }
}
