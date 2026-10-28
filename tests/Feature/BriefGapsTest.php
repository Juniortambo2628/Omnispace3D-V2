<?php

namespace Tests\Feature;

use App\Models\Setting;
use Database\Seeders\ContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class BriefGapsTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ContentSeeder::class);
        config(['omnispace.full_site' => true]);
    }

    public function test_gallery_categories_link_to_their_service_door(): void
    {
        $this->get('/work/gallery')->assertInertia(fn (Assert $page) => $page
            ->where('links.av-staging.service.slug', 'technical-production-av')
            ->where('links.exhibitions-stands.service.slug', 'exhibitions-custom-stands')
            ->has('links.structures-tents.cases', 0)); // drafts stay out for the public
    }

    public function test_footer_carries_social_profiles(): void
    {
        $this->get('/')->assertInertia(fn (Assert $page) => $page->where('site.socials.0', 'https://www.facebook.com/omnispace3D'));
    }

    public function test_new_business_contact_shows_only_once_named(): void
    {
        $this->get('/contact')->assertInertia(fn (Assert $page) => $page->where('newBusiness', null));

        Setting::updateOrCreate(['key' => 'new_business'], ['value' => ['name' => 'Jane Doe', 'email' => 'jane@omnispace3d.com']]);

        $this->get('/contact')->assertInertia(fn (Assert $page) => $page->where('newBusiness.name', 'Jane Doe'));
    }
}
