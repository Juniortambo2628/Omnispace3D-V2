<?php

use App\Http\Controllers\EnquiryController;
use App\Http\Controllers\PreviewController;
use App\Http\Controllers\SiteController;
use App\Http\Controllers\SitemapController;
use Illuminate\Support\Facades\Route;

// Ghost URLs still in Google's index (Blueprint §3.2) — 301 to their new homes.
Route::permanentRedirect('/what-we-do', '/services');
Route::permanentRedirect('/what-we-do/{any}', '/services')->where('any', '.*');
Route::permanentRedirect('/contact-us', '/contact');
Route::permanentRedirect('/privacy-policy.html', '/privacy');
Route::permanentRedirect('/home', '/');
Route::permanentRedirect('/index.php', '/');
Route::permanentRedirect('/page-contact.php', '/contact');
Route::permanentRedirect('/page-aboutus.php', '/about');
Route::permanentRedirect('/page-gallery.php', '/work/gallery');
Route::permanentRedirect('/page-past-events.php', '/work');
Route::permanentRedirect('/page-privacy.php', '/privacy');

Route::get('/', [SiteController::class, 'home'])->name('home');
Route::get('/contact', [SiteController::class, 'contact'])->name('contact');
Route::post('/contact', [EnquiryController::class, 'store'])->middleware('throttle:5,1')->name('contact.store');
Route::get('/privacy', [SiteController::class, 'privacy'])->name('privacy');
Route::get('/sitemap.xml', SitemapController::class);

// Client demo: a signed, expiring link from /admin turns on preview for that browser.
Route::get('/preview', [PreviewController::class, 'start'])->middleware('signed:relative')->name('preview.start');
Route::get('/preview/exit', [PreviewController::class, 'exit'])->name('preview.exit');

// Interim mode (Blueprint Scenario C): only Home + Contact live until content is ready.
Route::middleware('launch')->group(function () {
    Route::get('/work', [SiteController::class, 'work'])->name('work');
    Route::get('/work/gallery', [SiteController::class, 'gallery'])->name('gallery');
    Route::get('/work/{caseStudy:slug}', [SiteController::class, 'caseStudy'])->name('work.show');
    Route::get('/services', [SiteController::class, 'services'])->name('services');
    Route::get('/services/{service:slug}', [SiteController::class, 'service'])->name('services.show');
    Route::get('/safety-and-standards', [SiteController::class, 'safety'])->name('safety');
    Route::get('/about', [SiteController::class, 'about'])->name('about');
});
