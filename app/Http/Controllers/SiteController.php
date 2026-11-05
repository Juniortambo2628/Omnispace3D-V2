<?php

namespace App\Http\Controllers;

use App\Models\CaseStudy;
use App\Models\ClientLogo;
use App\Models\GalleryItem;
use App\Models\Sector;
use App\Models\Service;
use App\Models\Setting;
use App\Models\Stat;
use App\Models\TeamMember;
use App\Models\Testimonial;
use App\Support\Seo;
use Inertia\Inertia;
use Inertia\Response;

class SiteController extends Controller
{
    public function home(): Response
    {
        $cases = CaseStudy::viewable()->orderBy('sort');

        return $this->page('Home', [
            // Hero still + optional muted film (YouTube/Vimeo), and the "Owned, not hired" band, all editable in /admin settings.
            'hero' => [
                'image' => Setting::get('home_hero_image'),
                'videoUrl' => Setting::get('home_hero_video_url'),
                'ownedImage' => Setting::get('home_owned_image'),
            ],
            'stats' => Stat::visible()->limit(6)->get(['value', 'label']), // §6.2: six tiles
            'lead' => (clone $cases)->where('is_lead', true)->first(['title', 'slug', 'event', 'year', 'hero_image', 'context', 'metrics', 'permission_on_file', 'published_at'])?->append('is_draft'),
            'featured' => (clone $cases)->where('is_featured', true)->where('is_lead', false)->limit(3)->get(['title', 'slug', 'client', 'event', 'year', 'hero_image', 'permission_on_file', 'published_at'])->append('is_draft'),
            'logos' => ClientLogo::onWall()->get(['name', 'logo']),
            'services' => Service::orderBy('sort')->get(['name', 'slug', 'door_copy', 'hero_image']),
        ], Seo::meta('Home', 'OmniSpace 3D conceives, plans and runs Kenya’s most complex events — on infrastructure we own. Heads-of-state summits, international conferences, exhibitions.'));
    }

    public function work(): Response
    {
        return $this->page('Work/Index', [
            'cases' => CaseStudy::viewable()->with('sectors:id,slug', 'services:id,slug')
                ->orderByDesc('is_lead')->orderBy('sort')
                ->get(['id', 'title', 'slug', 'client', 'event', 'year', 'hero_image', 'permission_on_file', 'published_at'])->append('is_draft'),
            'sectors' => Sector::orderBy('sort')->get(['name', 'slug']),
            'services' => Service::orderBy('sort')->get(['name', 'slug']),
        ], Seo::meta('Work', 'Judge us by the rooms we’ve built — case studies from UN summits, international conferences and Kenya’s largest public events.'));
    }

    public function caseStudy(CaseStudy $caseStudy): Response
    {
        abort_unless(CaseStudy::viewable()->whereKey($caseStudy->id)->exists(), 404);

        $caseStudy->load('images', 'services:id,name,slug', 'sectors:id,name,slug');

        return $this->page('Work/Show', [
            'case' => $caseStudy->only([
                'title', 'slug', 'client', 'event', 'year', 'hero_image', 'hero_photographer_credit',
                'hero_video_url', 'context', 'brief', 'delivered', 'delivery_steps', 'metrics', 'safety_line',
                'images', 'services', 'sectors',
            ]) + ['testimonial' => $caseStudy->publicTestimonial(), 'is_draft' => $caseStudy->is_draft],
            'related' => CaseStudy::viewable()->whereKeyNot($caseStudy->id)
                ->whereHas('services', fn ($q) => $q->whereIn('services.id', $caseStudy->services->pluck('id')))
                ->limit(3)->get(['title', 'slug', 'client', 'event', 'year', 'hero_image', 'permission_on_file', 'published_at'])->append('is_draft'),
        ], Seo::meta(
            $caseStudy->title,
            $caseStudy->seo_description ?? str($caseStudy->context)->limit(155)->toString(),
            $caseStudy->hero_image ? "storage/{$caseStudy->hero_image}" : null,
        ));
    }

    public function gallery(): Response
    {
        return $this->page('Work/Gallery', [
            'items' => GalleryItem::where('published', true)->orderBy('sort')
                ->get(['id', 'category', 'image', 'video_url', 'caption', 'event', 'photographer_credit']),
            'categories' => GalleryItem::CATEGORIES,
            'links' => $this->galleryLinks(),
        ], Seo::meta('Gallery', 'Structures, AV & staging, décor, exhibition stands and site services — real OmniSpace 3D event photography.'));
    }

    public function services(): Response
    {
        return $this->page('Services/Index', [
            'services' => Service::orderBy('sort')->get(['name', 'slug', 'door_copy', 'summary', 'hero_image']),
        ], Seo::meta('Services', 'Event management, technical production & AV, event infrastructure at scale, and exhibitions — one partner, one accountability chain.'));
    }

    public function service(Service $service): Response
    {
        return $this->page('Services/Show', [
            'service' => $service,
            'cases' => $service->caseStudies()->viewable()->limit(3)->get(['title', 'slug', 'client', 'event', 'year', 'hero_image', 'permission_on_file', 'published_at'])->append('is_draft'),
            'others' => Service::whereKeyNot($service->id)->orderBy('sort')->get(['name', 'slug', 'door_copy']),
            'index' => Service::orderBy('sort')->pluck('id')->search($service->id) + 1,
        ], Seo::meta($service->name, $service->door_copy));
    }

    public function safety(): Response
    {
        return $this->page('Safety', [], Seo::meta('Safety & Standards', 'Every event de-risked before a single structure goes up — EHS oversight, risk methodology, engineering standards and QA.'));
    }

    public function about(): Response
    {
        return $this->page('About', [
            'team' => TeamMember::where('consented', true)->orderBy('sort')->get(['name', 'title', 'department', 'bio', 'portrait']),
            'testimonials' => Testimonial::where('cleared', true)->orderBy('sort')->get(['quote', 'name', 'title', 'organisation']),
            'stats' => Stat::visible()->get(['value', 'label']),
        ], Seo::meta('About', 'OmniSpace 3D Events Ltd — Nairobi, since 2018. Five full-time in-house departments and an owned national transport fleet.'));
    }

    public function contact(): Response
    {
        return $this->page('Contact', [
            'newBusiness' => filled(Setting::get('new_business')['name'] ?? null) ? Setting::get('new_business') : null,
        ], Seo::meta('Contact', 'Planning something complex? Start a conversation with OmniSpace 3D.'));
    }

    public function privacy(): Response
    {
        return $this->page('Privacy', [], Seo::meta('Privacy', 'Privacy policy for omnispace3d.com.'));
    }

    /** Per work type: its service door and up to three cases that show it in context. */
    private function galleryLinks(): array
    {
        $services = Service::whereIn('slug', GalleryItem::SERVICE_FOR)->get(['id', 'name', 'slug'])->keyBy('slug');

        return collect(GalleryItem::SERVICE_FOR)->map(function ($slug) use ($services) {
            $service = $services->get($slug);

            return $service ? [
                'service' => $service->only('name', 'slug'),
                'cases' => $service->caseStudies()->viewable()->orderByDesc('is_lead')->orderBy('sort')
                    ->limit(3)->get(['title', 'slug', 'event', 'year'])->map->only('slug', 'event', 'year'),
            ] : null;
        })->filter()->all();
    }

    private function page(string $component, array $props, array $meta): Response
    {
        return Inertia::render($component, $props)->withViewData(['meta' => $meta]);
    }
}
