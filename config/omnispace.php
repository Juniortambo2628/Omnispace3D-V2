<?php

return [
    'full_site' => env('LAUNCH_FULL_SITE', false),
    // Colour look: 'grey' (brand dark grey in place of black) or 'teal' (teal headings and dark blocks).
    'look' => env('SITE_LOOK', 'grey'),
    'mail_to' => env('MAIL_TO', 'info@omnispace3d.com'),
    'ga4_id' => env('GA4_ID'),
    'turnstile_site_key' => env('TURNSTILE_SITE_KEY'),
    'turnstile_secret' => env('TURNSTILE_SECRET'),
];
