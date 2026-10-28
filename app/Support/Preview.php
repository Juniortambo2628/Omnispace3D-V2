<?php

namespace App\Support;

/**
 * Who may see the unlaunched site and draft cases: signed-in editors, or a client holding a
 * signed preview link from /admin (stored in their session until the link expires).
 */
class Preview
{
    public const SESSION_KEY = 'client_preview_until';

    public static function active(): bool
    {
        return self::mode() !== null;
    }

    /** 'editor', 'client', or null for the public. */
    public static function mode(): ?string
    {
        if (request()->user()) {
            return 'editor';
        }

        return session(self::SESSION_KEY, 0) > now()->timestamp ? 'client' : null;
    }
}
