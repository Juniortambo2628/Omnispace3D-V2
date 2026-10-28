<?php

namespace App\Filament\Widgets;

use App\Models\CaseStudy;
use App\Models\Setting;
use App\Models\Stat;
use App\Models\TeamMember;
use App\Models\Testimonial;
use Filament\Widgets\Widget;

/**
 * What still stands between interim mode and the full launch: the content gates from
 * Blueprint §8, computed live, plus the §2.3 open verifications that only Susan can close.
 */
class LaunchChecklist extends Widget
{
    protected static ?int $sort = 2;

    protected string $view = 'filament.widgets.launch-checklist';

    protected int|string|array $columnSpan = 'full';

    protected function getViewData(): array
    {
        $launchCases = CaseStudy::count();
        $live = CaseStudy::published()->count();

        $items = [
            ['done' => $live >= 8, 'label' => "Launch case studies published ({$live} of 8–10 needed)", 'hint' => 'Tick client permission and set a publish date on each case.', 'url' => route('filament.admin.resources.case-studies.index')],
            ['done' => CaseStudy::whereNull('hero_image')->doesntExist(), 'label' => 'Every case has a hero photograph', 'hint' => CaseStudy::whereNull('hero_image')->count().' without one.', 'url' => route('filament.admin.resources.case-studies.index')],
            ['done' => CaseStudy::where('is_lead', true)->published()->exists(), 'label' => 'Lead case (GITEX) published', 'hint' => 'The homepage lead block stays hidden until it is.', 'url' => route('filament.admin.resources.case-studies.index')],
            ['done' => Testimonial::where('cleared', true)->count() >= 3, 'label' => 'Three to five cleared testimonials', 'hint' => 'Excerpts from the Letters of Reference, cleared by each client (§8.4).', 'url' => route('filament.admin.resources.testimonials.index')],
            ['done' => TeamMember::where('consented', true)->count() >= 5, 'label' => 'Five department heads with portraits and consent', 'hint' => 'About shows a department list until then (§8.5).', 'url' => route('filament.admin.resources.team-members.index')],
            ['done' => (bool) Setting::get('home_hero_video_url'), 'label' => 'Homepage hero film (optional)', 'hint' => 'A 45–60s YouTube/Vimeo link in Site settings.', 'url' => route('filament.admin.pages.site-settings')],
        ];

        // §2.3 open verifications — decisions, not data; tick off by resolving them in the content.
        $open = [
            'EHS exclusivity claim: keep “the only one in the region” or drop it',
            'Marathon participation figure: primary source for 30,000'.(Stat::where('label', 'like', '%marathon%')->where('verified', true)->exists() ? ' (verified)' : ''),
            'AmCham re-award and CCI direct-approach: logged in writing',
            'Company headcount before any “large team” language',
            'Atlanta office: still current?'.(Setting::get('us_office_confirmed') ? ' (confirmed)' : ''),
        ];

        return [
            'items' => $items,
            'done' => collect($items)->where('done', true)->count(),
            'open' => $open,
            'fullSite' => (bool) config('omnispace.full_site'),
        ];
    }
}
