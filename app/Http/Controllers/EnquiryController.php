<?php

namespace App\Http\Controllers;

use App\Models\Enquiry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rule;

class EnquiryController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'route' => ['required', Rule::in(array_keys(Enquiry::ROUTES))],
            'name' => ['required', 'string', 'max:120'],
            'organisation' => ['nullable', 'string', 'max:160'],
            'email' => ['required', 'email', 'max:160'],
            'phone' => ['nullable', 'string', 'max:40'],
            'note' => ['required', 'string', 'max:4000'],
            'website' => ['prohibited'], // honeypot
        ]);

        $this->verifyTurnstile($request);

        $enquiry = Enquiry::create($data);

        // The enquiry is already saved (and listed in /admin), so a mail failure must not
        // lose it or show the visitor an error.
        try {
            Mail::raw(
                collect($data)->map(fn ($v, $k) => ucfirst($k).': '.$v)->implode("\n"),
                fn ($m) => $m->to(config('omnispace.mail_to'))
                    ->replyTo($enquiry->email, $enquiry->name)
                    ->subject('['.Enquiry::ROUTES[$enquiry->route].'] '.$enquiry->name.' — omnispace3d.com'),
            );
        } catch (\Throwable $e) {
            report($e);
        }

        return back()->with('success', 'Thank you — we’ll be in touch shortly.');
    }

    /** Cloudflare Turnstile (free). Skipped when no secret is configured (local dev). */
    private function verifyTurnstile(Request $request): void
    {
        if (! $secret = config('omnispace.turnstile_secret')) {
            return;
        }

        $ok = Http::asForm()->post('https://challenges.cloudflare.com/turnstile/v0/siteverify', [
            'secret' => $secret,
            'response' => $request->input('cf-turnstile-response'),
            'remoteip' => $request->ip(),
        ])->json('success');

        abort_unless($ok, 422, 'Verification failed — please try again.');
    }
}
