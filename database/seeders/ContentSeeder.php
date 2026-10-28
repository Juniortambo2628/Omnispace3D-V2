<?php

namespace Database\Seeders;

use App\Models\CaseStudy;
use App\Models\ClientLogo;
use App\Models\GalleryItem;
use App\Models\Sector;
use App\Models\Service;
use App\Models\Setting;
use App\Models\Stat;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

/**
 * Seeds the skeleton from the Website Strategy & Blueprint (July 2026) and the
 * Drive brochures. Case studies are seeded UNPUBLISHED with permission_on_file
 * false: nothing goes live until clearances (§8) are ticked in /admin.
 */
class ContentSeeder extends Seeder
{
    public function run(): void
    {
        $sectors = collect([
            'Government & Multilateral', 'Diplomatic', 'Corporate', 'Exhibitions & Trade',
        ])->mapWithKeys(fn ($name, $i) => [$name => Sector::updateOrCreate(
            ['slug' => str($name)->slug()], ['name' => $name, 'sort' => $i],
        )]);

        // §6.4 — four doors.
        $services = collect([
            ['Event Management & Production', 'From first concept to final report — one partner, one accountability chain.',
                ['Concept development & planning', 'Run-of-show', 'Delegate registration (Cvent, RFID)', 'Protocol & VIP management', '10-Deliverable Production Framework']],
            ['Technical Production & AV', 'Show design, technical planning and flawless live delivery — on systems we own.',
                ['D&B Audiotechnik line array — audio to 50,000 pax', 'P2/P5 LED, indoor & outdoor', 'Martin lighting', 'BOSCH DCN interpretation', 'Fully kitted OB van', '1,000+ sqm of staging']],
            ['Event Infrastructure at Scale', 'Structures to 50 metres span — the only ones in Kenya — with flooring, power, climate and sanitation to match.',
                ['A-frame to 50m, Megaflex, Crystal Palace glass, pagodas', 'Raised flooring & HVAC', 'Generators 20–275 kVA', 'Self-powered telescoping floodlights', 'VVIP sanitation trailers & security screening', 'Owned transport fleet — prime movers to vans']],
            ['Exhibitions & Custom Stands', 'Design-and-build stands, shell scheme at scale — and the region’s only online exhibitor portal.',
                ['Custom stands & pavilions, built in our own workshops', 'Shell-scheme provision', 'Exhibitor account management', 'Online exhibitor portal — design, furnish, pay', 'Branding, furniture, AV & personnel']],
        ])->mapWithKeys(fn ($s, $i) => [$s[0] => Service::updateOrCreate(
            ['slug' => str($s[0])->slug()],
            ['name' => $s[0], 'door_copy' => $s[1], 'capabilities' => $s[2], 'sort' => $i],
        )]);

        // §2.2 — stats block. Verified tiles as recorded; edit in /admin.
        foreach ([
            ['14', 'heads of state · one summit', 'ICPD25, Experience Register', true],
            ['10,000+', 'delegates from 100+ countries', 'ICPD25, Experience Register', true],
            ['30,000+', 'sqm of tent structures', 'Infrastructure & Services 2026 brochure', true],
            ['50m', 'Kenya’s only 50m-span structure', 'Capability Master File §2/§3', true],
            ['5', 'full-time in-house departments', 'Repositioning Overview, Pillar 3', true],
            ['2018', 'delivering since', 'Certificate of Incorporation, 14 March 2018', true],
            // Homepage shows the first six (§6.2 wireframe); this one appears on About.
            ['12,000+', 'delegates — GITEX Africa Kenya 2026', 'Experience Register', true],
            // §2.3 open item 2 — press-sourced only; stays hidden until verified.
            ['30,000', 'registered marathon participants', 'Press only — needs primary source', false],
        ] as $i => [$value, $label, $source, $verified]) {
            Stat::updateOrCreate(['label' => $label], compact('value', 'source', 'verified') + ['sort' => $i]);
        }

        // §8.1 — the nine launch cases. Unpublished until cleared. Draft copy v1 fills empty fields only.
        $copy = require __DIR__.'/data/case-copy.php';
        $gov = $sectors['Government & Multilateral'];
        foreach ([
            ['Kaoun International — GITEX Africa / AI Everything Kenya, 2026', 'Kaoun International (DWTC)', 'GITEX Africa / AI Everything Kenya', 2026, 1, true, [$sectors['Exhibitions & Trade']], ['Event Infrastructure at Scale', 'Exhibitions & Custom Stands'], [['12,000+', 'delegates'], ['100+', 'countries']]],
            ['UN-Habitat — UN-Habitat Assembly 2.0, 2023', 'UN-Habitat', 'UN-Habitat Assembly', 2023, 1, false, [$gov], ['Event Management & Production'], [['3,600', 'delegates'], ['Sole', 'consultant']]],
            ['UNFPA — Nairobi Summit / ICPD25, 2019', 'UNFPA', 'Nairobi Summit on ICPD25', 2019, 1, false, [$gov], ['Event Infrastructure at Scale', 'Event Management & Production'], [['14', 'heads of state'], ['10,000+', 'delegates'], ['100+', 'countries']]],
            ['EMAP Global / EnergyNet — Africa Energy Forum, 2023', 'EnergyNet', 'Africa Energy Forum', 2023, 1, false, [$sectors['Corporate']], ['Event Infrastructure at Scale', 'Technical Production & AV'], [['3,000+', 'international delegates'], ['100+', 'exhibitors'], ['15', 'month planning cycle']]],
            ['Council of Governors — Devolution Conference, 2025', 'Council of Governors', 'Devolution Conference', 2025, 1, false, [$gov], ['Event Infrastructure at Scale'], [['9,000+', 'delegates']]],
            ['Tatu City — Tatu City Live, 2026', 'Tatu City', 'Tatu City Live', 2026, 3, false, [$sectors['Corporate']], ['Technical Production & AV'], [['~600', 'guests'], ['3-part', 'production'], ['0', 'safety incidents']]],
            ['After Six Creatives — Standard Chartered Nairobi Marathon, 2025', 'After Six Creatives', 'Standard Chartered Nairobi Marathon', 2025, 1, false, [$sectors['Corporate']], ['Event Infrastructure at Scale'], []],
            ['IATA — Ground Handling Conference, 2025', 'IATA', 'IATA Ground Handling Conference', 2025, 2, false, [$gov], ['Technical Production & AV'], [['850+', 'delegates'], ['87', 'countries'], ['78', 'airlines']]],
            ['British High Commission — King’s Birthday Celebration, 2025', 'British High Commission', 'King’s Birthday Celebration', 2025, 2, false, [$sectors['Diplomatic']], ['Event Management & Production'], [['1,500+', 'guests']]],
        ] as $i => [$title, $client, $event, $year, $tier, $lead, $caseSectors, $caseServices, $metrics]) {
            $case = CaseStudy::updateOrCreate(['slug' => str($title)->slug()], [
                'title' => $title, 'client' => $client, 'event' => $event, 'year' => $year,
                'tier' => $tier, 'is_lead' => $lead, 'is_featured' => $i < 6, 'sort' => $i,
                'metrics' => array_map(fn ($m) => ['value' => $m[0], 'label' => $m[1]], $metrics),
            ]);
            $this->fillCopy($case, $copy[$client] ?? []);
            $case->sectors()->sync(collect($caseSectors)->pluck('id'));
            $case->services()->sync($services->only($caseServices)->pluck('id'));
        }

        // §8.3 — logos carried over from the previous omnispace3d.com, where they were
        // already published with client permission. Files: database/seeders/assets/clients.
        $cleared = [
            'The World Bank' => 'world-bank.svg', 'One Planet Summit' => 'one-planet-summit.png',
            'Barclays Kenya Open' => 'barclays-kenya-open.png', 'Magical Kenya' => 'magical-kenya.png',
            'The Kenya Open' => 'kenya-open-golf.png', 'KCB' => 'kcb.png', 'EABL' => 'eabl.png',
            'USIU-Africa' => 'usiu-africa.png', 'Muthaiga Golf Club' => 'muthaiga-golf-club.png',
            'Karen Country Club' => 'karen-country-club.png', 'KICC' => 'kicc.png',
            'Gem Suites' => 'gem-suites.png', 'Amaica' => 'amaica.png',
        ];
        $sort = 0;
        foreach ($cleared as $name => $file) {
            ClientLogo::updateOrCreate(['name' => $name], [
                'logo' => $this->publishLogo($file), 'permission_on_file' => true, 'sort' => $sort++,
            ]);
        }

        // Blueprint §8.3 candidates — permission requests pending, so they stay off the wall.
        foreach ([
            'Council of Governors', 'Kaoun International', 'IATA', 'British High Commission', 'IBM', 'CCI Kenya',
            'Tatu City', 'AmCham Kenya', 'ID4Africa', 'KDIC', 'Britam', 'Co-operative Bank', 'Medic East Africa',
            'EnergyNet', 'Standard Chartered',
        ] as $name) {
            ClientLogo::firstOrCreate(['name' => $name], ['sort' => $sort++]);
        }

        // Standing rule 2: UN emblems never reach the wall (UNEP was on the old site's wall).
        ClientLogo::updateOrCreate(['name' => 'UNEP'], ['logo' => $this->publishLogo('unep.png'), 'is_un_agency' => true, 'sort' => 99]);
        foreach (['UNFPA', 'UN-Habitat'] as $name) {
            ClientLogo::updateOrCreate(['name' => $name], ['is_un_agency' => true, 'sort' => 99]);
        }

        // Real OmniSpace photography (own Facebook archive, July 2026 sort). Credit: OmniSpace 3D.
        $doors = [
            'event-management-production' => 'gitex-kenya-2026_structures_01.jpg',
            'technical-production-av' => 'gitex-kenya-2026_av-staging_01.jpg',
            'event-infrastructure-at-scale' => 'glass-structure-forest-aerial.jpg',
            'exhibitions-custom-stands' => 'id4africa-2023_exhibitions_04.jpg',
        ];
        foreach ($doors as $slug => $file) {
            Service::where('slug', $slug)->update(['hero_image' => $this->publishPhoto($file), 'hero_photographer_credit' => 'OmniSpace 3D']);
        }

        $heroes = [
            'kaoun-international-gitex-africa-ai-everything-kenya-2026' => 'gitex-kenya-2026_av-staging_03.jpg',
            'council-of-governors-devolution-conference-2025' => 'devolution-2025_site-services_01.jpg',
        ];
        foreach ($heroes as $slug => $file) {
            CaseStudy::where('slug', $slug)->update(['hero_image' => $this->publishPhoto($file), 'hero_photographer_credit' => 'OmniSpace 3D']);
        }

        $gitex = CaseStudy::where('slug', 'kaoun-international-gitex-africa-ai-everything-kenya-2026')->first();
        $gitex->metrics = [...$gitex->metrics, ['value' => '2', 'label' => 'venues — KICC & Sarit Expo']];
        $gitex->save();
        foreach ([
            ['gitex-kenya-2026_structures_01.jpg', 'Hall 2 entrance with the AI Everything Kenya welcome arch'],
            ['gitex-kenya-2026_exhibitions_02.jpg', 'Media Centre with branded walls and journalists at work'],
            ['gitex-kenya-2026_exhibitions_01.jpg', 'Workshop room built inside the hall'],
            ['gitex-kenya-2026_av-staging_02.jpg', 'NXT stage with slatted backdrop and LED screen'],
            ['gitex-kenya-2026_av-staging_01.jpg', 'Inclusive AI Summit stage: curved LED wall over a lit circular platform'],
            ['gitex-kenya-2026_decor_01.jpg', 'Delegate lounge under the GITEX identity'],
        ] as $i => [$file, $alt]) {
            $gitex->images()->updateOrCreate(['sort' => $i], ['path' => $this->publishPhoto($file), 'alt' => $alt, 'photographer_credit' => 'OmniSpace 3D']);
        }

        // Gallery (§6.3) — the same credited photos, by type of work.
        foreach ([
            ['glass-structure-dusk.jpg', 'structures-tents', 'Clear-span glass structure at dusk', null],
            ['glass-structure-forest-aerial.jpg', 'structures-tents', 'Glass structure set into forest, from the air', null],
            ['wrc-safari-rally-2025_structures_06.jpg', 'structures-tents', 'Hospitality village beside the rally stage', 'WRC Safari Rally'],
            ['gitex-kenya-2026_structures_01.jpg', 'structures-tents', 'Hall 2 entrance arch', 'GITEX Kenya 2026'],
            ['gitex-kenya-2026_av-staging_03.jpg', 'av-staging', 'Main stage: curved LED wall and lit circular stage', 'GITEX Kenya 2026'],
            ['gitex-kenya-2026_av-staging_01.jpg', 'av-staging', 'Inclusive AI Summit stage', 'GITEX Kenya 2026'],
            ['gitex-kenya-2026_av-staging_02.jpg', 'av-staging', 'NXT stage', 'GITEX Kenya 2026'],
            ['gitex-kenya-2026_decor_01.jpg', 'decor-furnishing', 'Delegate lounge', 'GITEX Kenya 2026'],
            ['gitex-kenya-2026_exhibitions_01.jpg', 'exhibitions-stands', 'Workshop room built inside the hall', 'GITEX Kenya 2026'],
            ['gitex-kenya-2026_exhibitions_02.jpg', 'exhibitions-stands', 'Media Centre', 'GITEX Kenya 2026'],
            ['id4africa-2023_exhibitions_04.jpg', 'exhibitions-stands', 'Thales custom stand', 'ID4Africa 2023'],
            ['id4africa-2023_exhibitions_06.jpg', 'exhibitions-stands', 'IN Groupe custom stand', 'ID4Africa 2023'],
            ['devolution-2025_site-services_01.jpg', 'site-services', 'Conference signage on structure', 'Devolution Conference 2025'],
        ] as $i => [$file, $category, $caption, $event]) {
            GalleryItem::updateOrCreate(['image' => "seed/{$file}"], [
                'category' => $category, 'caption' => $caption, 'event' => $event,
                'photographer_credit' => 'OmniSpace 3D', 'sort' => $i,
            ]);
            $this->publishPhoto($file);
        }

        // §6.6 footer record. Atlanta office hidden until confirmed (open item 5).
        foreach ([
            'address' => ['streetAddress' => 'Eldama Park', 'addressLocality' => 'Nairobi', 'addressCountry' => 'KE'],
            'email' => 'info@omnispace3d.com',
            'phones' => ['+254 706 001 723', '+254 20 428 9504'],
            'memberships' => ['EMAK', 'MSK', 'PRSK', 'MPI'],
            'socials' => [],
            'us_office_confirmed' => false,
            'home_hero_image' => $this->publishPhoto('glass-structure-dusk.jpg'),
            'home_owned_image' => $this->publishPhoto('wrc-safari-rally-2025_structures_06.jpg'),
        ] as $key => $value) {
            Setting::updateOrCreate(['key' => $key], ['value' => $value]);
        }
    }

    /**
     * Writes draft copy into fields that are blank, a bare [placeholder], or the old seeded
     * GITEX one-liner — so real edits made in /admin survive a re-seed.
     */
    private function fillCopy(CaseStudy $case, array $copy): void
    {
        $superseded = ['A global organiser chose OmniSpace 3D as its Kenyan delivery partner: lead local coordinator for Dubai World Trade Centre’s Kaoun International, across two venues.'];

        if (isset($copy['delivered'])) {
            $copy['delivered'] = '<ul>'.collect($copy['delivered'])->map(fn ($item) => '<li>'.e($item).'</li>')->join('').'</ul>';
        }
        foreach ($copy as $field => $value) {
            $current = trim(strip_tags((string) $case->{$field}));
            if ($current === '' || preg_match('/^\[[^\]]*\]$/u', $current) || in_array($current, $superseded, true)) {
                $case->{$field} = $value;
            }
        }
        $case->save();
    }

    private function publishLogo(string $file): string
    {
        $path = "logos/{$file}";
        Storage::disk('public')->put($path, file_get_contents(database_path("seeders/assets/clients/{$file}")));

        return $path;
    }

    private function publishPhoto(string $file): string
    {
        $path = "seed/{$file}";
        Storage::disk('public')->put($path, file_get_contents(database_path("seeders/assets/photos/{$file}")));

        return $path;
    }
}
