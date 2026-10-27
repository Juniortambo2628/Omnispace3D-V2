<?php

namespace App\Http\Controllers;

use App\Models\CaseStudy;
use App\Models\Service;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function __invoke(): Response
    {
        $urls = collect(['/', '/work', '/work/gallery', '/services', '/safety-and-standards', '/about', '/contact'])
            ->map(fn ($p) => ['loc' => url($p), 'lastmod' => null])
            ->concat(Service::all()->map(fn ($s) => ['loc' => route('services.show', $s), 'lastmod' => $s->updated_at]))
            ->concat(CaseStudy::published()->get()->map(fn ($c) => ['loc' => route('work.show', $c), 'lastmod' => $c->updated_at]));

        return response()->view('sitemap', ['urls' => $urls])->header('Content-Type', 'application/xml');
    }
}
