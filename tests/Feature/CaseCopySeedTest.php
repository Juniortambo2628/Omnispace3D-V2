<?php

namespace Tests\Feature;

use App\Models\CaseStudy;
use Database\Seeders\ContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CaseCopySeedTest extends TestCase
{
    use RefreshDatabase;

    public function test_draft_copy_loads_unpublished_and_never_overwrites_admin_edits(): void
    {
        $this->seed(ContentSeeder::class);

        $tatu = CaseStudy::where('client', 'Tatu City')->first();
        $this->assertStringContainsString('Rendeavour', $tatu->context);
        $this->assertStringStartsWith('<ul><li>', $tatu->delivered);
        $this->assertFalse($tatu->testimonial_cleared);
        $this->assertNull($tatu->publicTestimonial());
        $this->assertSame(0, CaseStudy::published()->count());

        $tatu->update(['context' => 'Edited in admin.']);
        $this->seed(ContentSeeder::class);

        $this->assertSame('Edited in admin.', $tatu->fresh()->context);
    }
}
