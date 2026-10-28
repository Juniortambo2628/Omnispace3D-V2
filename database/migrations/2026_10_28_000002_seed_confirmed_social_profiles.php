<?php

use App\Models\Setting;
use Illuminate\Database\Migrations\Migration;

/** Adds the two confirmed OmniSpace 3D profiles to the footer — only if nobody has set socials yet. */
return new class extends Migration
{
    public function up(): void
    {
        if (blank(Setting::get('socials'))) {
            Setting::updateOrCreate(['key' => 'socials'], ['value' => [
                'https://www.facebook.com/omnispace3D',
                'https://www.youtube.com/channel/UC2oyhzKitEJ1fCI0F7CDetw',
            ]]);
        }
    }

    public function down(): void
    {
        //
    }
};
