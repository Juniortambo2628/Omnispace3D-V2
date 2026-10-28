<?php

namespace Tests\Feature;

use App\Models\CaseStudy;
use Database\Seeders\ContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\URL;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ClientPreviewTest extends TestCase
{
    use RefreshDatabase;

    private function lead(): CaseStudy
    {
        return CaseStudy::where('is_lead', true)->first();
    }

    public function test_the_public_never_sees_drafts(): void
    {
        $this->seed(ContentSeeder::class);
        config(['omnispace.full_site' => true]);

        $this->get('/work/'.$this->lead()->slug)->assertNotFound();
        $this->get('/work')->assertInertia(fn (Assert $page) => $page->has('cases', 0)->where('site.preview', null));
    }

    public function test_a_signed_link_shows_drafts_with_the_disclaimer_and_noindex(): void
    {
        $this->seed(ContentSeeder::class);
        config(['omnispace.full_site' => false]);

        $this->get('/preview')->assertForbidden(); // unsigned

        $this->get(URL::temporarySignedRoute('preview.start', now()->addDays(14), absolute: false))->assertRedirect('/');

        $this->get('/work/'.$this->lead()->slug)
            ->assertOk()
            ->assertHeader('X-Robots-Tag', 'noindex, nofollow')
            ->assertInertia(fn (Assert $page) => $page
                ->where('site.preview', 'client')
                ->where('site.fullSite', true)
                ->where('case.is_draft', true));

        $this->get('/preview/exit');
        $this->get('/work/'.$this->lead()->slug)->assertRedirect('/');
    }

    public function test_an_expired_link_is_refused(): void
    {
        $url = URL::temporarySignedRoute('preview.start', now()->addDay(), absolute: false);
        $this->travel(2)->days();

        $this->get($url)->assertForbidden();
    }
}
