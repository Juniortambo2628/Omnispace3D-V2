<?php

namespace App\Http\Controllers;

use App\Support\Preview;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

/** Client demo links: a signed, expiring URL turns on preview for that browser (§5.5 interim mode stays public). */
class PreviewController extends Controller
{
    public function start(Request $request): RedirectResponse
    {
        $request->session()->put(Preview::SESSION_KEY, (int) $request->query('expires'));

        return redirect()->route('home');
    }

    public function exit(Request $request): RedirectResponse
    {
        $request->session()->forget(Preview::SESSION_KEY);

        return redirect()->route('home');
    }
}
