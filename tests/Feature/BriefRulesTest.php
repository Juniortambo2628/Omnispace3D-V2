<?php

namespace Tests\Feature;

use App\Models\CaseStudy;
use App\Models\ClientLogo;
use App\Models\Stat;
use App\Rules\ScaleOnly;
use Database\Seeders\ContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Validator;
use Tests\TestCase;

/** The blueprint's standing rules, enforced in code. */
class BriefRulesTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ContentSeeder::class);
    }

    public function test_ghost_urls_301(): void
    {
        $this->get('/what-we-do/')->assertStatus(301)->assertRedirect('/services');
        $this->get('/contact-us')->assertStatus(301)->assertRedirect('/contact');
        $this->get('/privacy-policy.html')->assertStatus(301)->assertRedirect('/privacy');
    }

    public function test_home_renders_with_server_side_title_and_schema(): void
    {
        $this->get('/')->assertOk()
            ->assertSee('OmniSpace 3D | End-to-End Event Production, Kenya', false)
            ->assertSee('"@type":"Organization"', false)
            ->assertSee('Eldama Park', false);
    }

    public function test_unverified_stats_never_render(): void
    {
        $this->assertFalse(Stat::visible()->where('label', 'like', '%marathon%')->exists());
        $this->get('/')->assertDontSee('registered marathon participants');
    }

    public function test_un_agency_logos_never_reach_the_wall(): void
    {
        ClientLogo::query()->update(['permission_on_file' => true, 'logo' => 'x.png']);
        $this->assertFalse(ClientLogo::onWall()->where('is_un_agency', true)->exists());
    }

    public function test_old_site_logos_are_on_the_wall_but_unep_is_not(): void
    {
        $wall = ClientLogo::onWall()->pluck('name');
        $this->assertCount(13, $wall);
        $this->assertNotContains('UNEP', $wall);
        $this->assertNotContains('IATA', $wall); // blueprint candidate, permission pending
    }

    public function test_uncleared_cases_are_hidden(): void
    {
        $this->assertSame(0, CaseStudy::published()->count());
    }

    public function test_contract_values_are_rejected(): void
    {
        foreach (['KES 12m', 'USD 400,000', '$1.2 million'] as $bad) {
            $this->assertTrue(Validator::make(['v' => $bad], ['v' => [new ScaleOnly]])->fails(), $bad);
        }
        $this->assertFalse(Validator::make(['v' => '10,000+ delegates'], ['v' => [new ScaleOnly]])->fails());
    }

    public function test_interim_mode_hides_unfinished_sections(): void
    {
        config(['omnispace.full_site' => false]);
        $this->get('/work')->assertRedirect('/');

        config(['omnispace.full_site' => true]);
        $this->get('/work')->assertOk();
    }

    public function test_contact_form_stores_and_mails(): void
    {
        \Illuminate\Support\Facades\Mail::fake();
        $this->post('/contact', [
            'route' => 'new-business', 'name' => 'Test', 'email' => 't@example.com', 'note' => 'Summit for 3,000',
        ])->assertRedirect();
        $this->assertDatabaseHas('enquiries', ['email' => 't@example.com', 'route' => 'new-business']);
    }

    public function test_enquiry_is_kept_when_mail_fails(): void
    {
        \Illuminate\Support\Facades\Mail::shouldReceive('raw')->andThrow(new \RuntimeException('SMTP down'));

        $this->post('/contact', [
            'route' => 'general', 'name' => 'Test', 'email' => 'm@example.com', 'note' => 'Hello',
        ])->assertRedirect()->assertSessionHas('success');
        $this->assertDatabaseHas('enquiries', ['email' => 'm@example.com']);
    }

    public function test_signed_in_editors_preview_the_full_site_in_interim_mode(): void
    {
        config(['omnispace.full_site' => false]);
        $this->get('/')->assertInertia(fn ($page) => $page->where('site.fullSite', false)->where('site.preview', null));

        $this->actingAs(\App\Models\User::factory()->create());
        $this->get('/')->assertInertia(fn ($page) => $page->where('site.fullSite', true)->where('site.preview', 'editor'));
        $this->get('/work')->assertOk();
    }
}
