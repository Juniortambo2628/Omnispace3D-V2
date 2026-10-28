<?php

namespace Tests\Feature;

use App\Filament\Pages\SiteSettings;
use App\Models\Setting;
use App\Models\User;
use Database\Seeders\ContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Tests\TestCase;

class SiteSettingsTest extends TestCase
{
    use RefreshDatabase;

    public function test_editors_can_update_the_hero_film_and_company_record(): void
    {
        $this->seed(ContentSeeder::class);
        $this->actingAs(User::factory()->create());

        Livewire::test(SiteSettings::class)
            ->set('data.home_hero_video_url', 'https://www.youtube.com/watch?v=9ISOzZSMjck')
            ->set('data.email', 'info@omnispace3d.com')
            ->call('save')
            ->assertHasNoErrors();

        $this->assertSame('https://www.youtube.com/watch?v=9ISOzZSMjck', Setting::get('home_hero_video_url'));
        $this->assertSame('KE', Setting::get('address')['addressCountry']);
    }

    public function test_hero_film_must_be_youtube_or_vimeo(): void
    {
        $this->seed(ContentSeeder::class);
        $this->actingAs(User::factory()->create());

        Livewire::test(SiteSettings::class)
            ->set('data.home_hero_video_url', 'https://example.com/film.mp4')
            ->call('save')
            ->assertHasErrors(['data.home_hero_video_url']);
    }
}
