<?php

namespace App\Support;

/**
 * Colour look under review (5 Nov 2026 feedback: no black; compare a grey look with a teal-led one).
 * `?look=grey|teal` on any page remembers the choice for that browser; otherwise SITE_LOOK applies.
 */
class Look
{
    public const LOOKS = ['grey', 'teal'];

    public const SESSION_KEY = 'look';

    public static function current(): string
    {
        $look = session(self::SESSION_KEY, config('omnispace.look'));

        return in_array($look, self::LOOKS, true) ? $look : self::LOOKS[0];
    }
}
