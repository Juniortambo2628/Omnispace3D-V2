<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Content model for omnispace3d.com — mirrors Blueprint §4/§6/§8.
 * See docs/NO-COST-PLAN.md §4.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sectors', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->unsignedSmallInteger('sort')->default(0);
            $table->timestamps();
        });

        // The four "doors" (§6.4).
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('door_copy');
            $table->text('summary')->nullable();
            $table->longText('body')->nullable();
            $table->json('capabilities')->nullable(); // proof strip items
            $table->string('hero_image')->nullable();
            $table->string('hero_photographer_credit')->nullable();
            $table->unsignedSmallInteger('sort')->default(0);
            $table->timestamps();
        });

        // Case-study template (§6.3). Metrics are scale-only — standing rule 1.
        Schema::create('case_studies', function (Blueprint $table) {
            $table->id();
            $table->string('title');            // "UNFPA — Nairobi Summit / ICPD25, 2019"
            $table->string('slug')->unique();
            $table->string('client');
            $table->string('event');
            $table->unsignedSmallInteger('year');
            $table->unsignedTinyInteger('tier')->default(3); // §2.1 tiers 1–3
            $table->boolean('is_lead')->default(false);
            $table->boolean('is_featured')->default(false);
            $table->string('hero_image')->nullable();
            $table->string('hero_photographer_credit')->nullable();
            $table->string('hero_video_url')->nullable(); // YouTube/Vimeo only
            $table->text('context')->nullable();
            $table->text('brief')->nullable();
            $table->longText('delivered')->nullable();
            $table->json('metrics')->nullable();          // [{value, label}]
            $table->text('safety_line')->nullable();
            $table->text('testimonial')->nullable();
            $table->string('testimonial_attribution')->nullable();
            $table->boolean('testimonial_cleared')->default(false);
            $table->boolean('permission_on_file')->default(false);
            $table->string('seo_description', 300)->nullable();
            $table->unsignedSmallInteger('sort')->default(0);
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });

        Schema::create('case_study_sector', function (Blueprint $table) {
            $table->foreignId('case_study_id')->constrained()->cascadeOnDelete();
            $table->foreignId('sector_id')->constrained()->cascadeOnDelete();
            $table->primary(['case_study_id', 'sector_id']);
        });

        Schema::create('case_study_service', function (Blueprint $table) {
            $table->foreignId('case_study_id')->constrained()->cascadeOnDelete();
            $table->foreignId('service_id')->constrained()->cascadeOnDelete();
            $table->primary(['case_study_id', 'service_id']);
        });

        Schema::create('case_study_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('case_study_id')->constrained()->cascadeOnDelete();
            $table->string('path');
            $table->string('alt');
            $table->string('photographer_credit');
            $table->unsignedSmallInteger('sort')->default(0);
            $table->timestamps();
        });

        // The Gallery (§6.3) — browsable archive by work type.
        Schema::create('gallery_items', function (Blueprint $table) {
            $table->id();
            $table->string('category');
            $table->string('image')->nullable();
            $table->string('video_url')->nullable();
            $table->string('caption');
            $table->string('event')->nullable();
            $table->string('photographer_credit');
            $table->foreignId('case_study_id')->nullable()->constrained()->nullOnDelete();
            $table->boolean('published')->default(true);
            $table->unsignedSmallInteger('sort')->default(0);
            $table->timestamps();
        });

        // "OmniSpace by the numbers" (§2.2) — only verified tiles render.
        Schema::create('stats', function (Blueprint $table) {
            $table->id();
            $table->string('value');   // "14", "10,000+"
            $table->string('label');   // "heads of state · one summit"
            $table->string('source');
            $table->boolean('verified')->default(false);
            $table->unsignedSmallInteger('sort')->default(0);
            $table->timestamps();
        });

        // Logo wall (§8.3) — standing rule 2 + written permission.
        Schema::create('client_logos', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('logo')->nullable();
            $table->boolean('permission_on_file')->default(false);
            $table->boolean('is_un_agency')->default(false);
            $table->unsignedSmallInteger('sort')->default(0);
            $table->timestamps();
        });

        Schema::create('testimonials', function (Blueprint $table) {
            $table->id();
            $table->text('quote');
            $table->string('name')->nullable();
            $table->string('title')->nullable();
            $table->string('organisation');
            $table->boolean('cleared')->default(false);
            $table->unsignedSmallInteger('sort')->default(0);
            $table->timestamps();
        });

        Schema::create('team_members', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('title');
            $table->string('department')->nullable();
            $table->text('bio')->nullable();
            $table->string('portrait')->nullable();
            $table->boolean('consented')->default(false);
            $table->unsignedSmallInteger('sort')->default(0);
            $table->timestamps();
        });

        // Contact form, triaged (§6.6).
        Schema::create('enquiries', function (Blueprint $table) {
            $table->id();
            $table->string('route'); // new-business | general | careers
            $table->string('name');
            $table->string('organisation')->nullable();
            $table->string('email');
            $table->string('phone')->nullable();
            $table->text('note');
            $table->timestamp('handled_at')->nullable();
            $table->timestamps();
        });

        // Single-row key/value store for the footer record + Organization schema.
        Schema::create('settings', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->json('value')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        foreach ([
            'settings', 'enquiries', 'team_members', 'testimonials', 'client_logos', 'stats',
            'gallery_items', 'case_study_images', 'case_study_service', 'case_study_sector',
            'case_studies', 'services', 'sectors',
        ] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
