<?php

namespace Database\Seeders;

use App\Models\CaseStudy;
use Illuminate\Database\Seeder;

/**
 * LOCAL PREVIEW ONLY — publishes the GITEX and Devolution cases so the homepage and case template can be
 * reviewed before clearances exist. Never run in production: real publication waits for
 * permission_on_file to be ticked in /admin (Blueprint §8.1). Bracketed text is placeholder copy.
 */
class DemoContentSeeder extends Seeder
{
    public function run(): void
    {
        CaseStudy::whereIn('slug', [
            'kaoun-international-gitex-africa-ai-everything-kenya-2026',
            'council-of-governors-devolution-conference-2025',
        ])->update(['permission_on_file' => true, 'published_at' => now()->subDay()]);

        CaseStudy::where('slug', 'kaoun-international-gitex-africa-ai-everything-kenya-2026')->update([
            'brief' => '[What made it complex — two venues run as one show, international exhibitor standards, timeline, site conditions.]',
            'delivery_steps' => [
                ['title' => 'Design', 'body' => '[Venue layouts across KICC and Sarit Expo, CAD floor plans, exhibitor zoning.]'],
                ['title' => 'Build', 'body' => '[Structures, Hall 2 entrance, media centre, workshop rooms — with quantities.]'],
                ['title' => 'Technical production', 'body' => '[Main-stage LED, audio, lighting, the NXT stage — screens and systems counted.]'],
                ['title' => 'Show-calling', 'body' => '[Run-of-show across both venues, crew on site per day.]'],
                ['title' => 'Derig', 'body' => '[Venues handed back on schedule.]'],
            ],
            'safety_line' => '[Risk assessment conducted, EHS oversight on both venues.]',
        ]);
    }
}
