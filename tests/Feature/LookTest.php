<?php

namespace Tests\Feature;

use App\Support\Look;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/** 5 Nov 2026 review: no black; the client compares a grey look with a teal-led one. */
class LookTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_default_look_is_grey(): void
    {
        $this->get('/')->assertOk()->assertSee('data-look="grey"', false);
    }

    public function test_a_look_chosen_with_the_query_follows_the_visitor(): void
    {
        $this->get('/?look=teal')->assertOk()->assertSee('data-look="teal"', false);
        $this->get('/contact')->assertOk()->assertSee('data-look="teal"', false);

        $this->get('/contact?look=grey')->assertSee('data-look="grey"', false);
        $this->assertSame('grey', session(Look::SESSION_KEY));
    }

    public function test_an_unknown_look_is_ignored(): void
    {
        $this->get('/?look=black')->assertOk()->assertSee('data-look="grey"', false);
    }

    public function test_site_look_applies_when_nothing_is_chosen(): void
    {
        config(['omnispace.look' => 'teal']);

        $this->get('/')->assertSee('data-look="teal"', false);
    }
}
