<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/** Design pass v1: "What OmniSpace 3D delivered" as numbered steps (brief → derig). */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('case_studies', function (Blueprint $table) {
            $table->json('delivery_steps')->nullable()->after('delivered'); // [{title, body}]
        });
    }

    public function down(): void
    {
        Schema::table('case_studies', fn (Blueprint $table) => $table->dropColumn('delivery_steps'));
    }
};
