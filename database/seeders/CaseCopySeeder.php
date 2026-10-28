<?php

namespace Database\Seeders;

use App\Models\CaseStudy;
use Illuminate\Database\Seeder;

/**
 * Loads the draft case-study copy (data/case-copy.php) into existing cases — text fields
 * only. Safe on a live site: touches nothing else, and fills only fields that are blank, a
 * bare [placeholder], or the old seeded GITEX one-liner, so edits made in /admin survive.
 */
class CaseCopySeeder extends Seeder
{
    private const SUPERSEDED = [
        'A global organiser chose OmniSpace 3D as its Kenyan delivery partner: lead local coordinator for Dubai World Trade Centre’s Kaoun International, across two venues.',
    ];

    public function run(): void
    {
        foreach (require __DIR__.'/data/case-copy.php' as $client => $copy) {
            if ($case = CaseStudy::where('client', $client)->first()) {
                $this->fill($case, $copy);
            }
        }
    }

    private function fill(CaseStudy $case, array $copy): void
    {
        if (isset($copy['delivered'])) {
            $copy['delivered'] = '<ul>'.collect($copy['delivered'])->map(fn ($item) => '<li>'.e($item).'</li>')->join('').'</ul>';
        }
        foreach ($copy as $field => $value) {
            $current = trim(strip_tags((string) $case->{$field}));
            if ($current === '' || preg_match('/^\[[^\]]*\]$/u', $current) || in_array($current, self::SUPERSEDED, true)) {
                $case->{$field} = $value;
            }
        }
        $case->save();
    }
}
