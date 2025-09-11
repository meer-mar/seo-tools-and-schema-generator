<?php

/**
 * @see https://github.com/artesaos/seotools
 * SEO configuration optimized for Eagles Seo Tools
 */

return [

    // 🔹 Basic Meta Configuration
    'meta' => [
        'defaults' => [
            // 'title'       => 'Eagles Seo Tools',         // Default site title
            'titleBefore' => false,                       // Title separator position
            'description' => 'Explore expert articles, Eagles Seo Tools insights, property guides, and the latest trends in the Eagles Seo Tools.',
            'separator'   => ' | ',                       // Separator for title
            'keywords'    => ['Eagles Seo Tools', 'property tips', 'housing market', 'Eagles Seo Tools'],
            'canonical'   => 'current',                   // Use current URL as canonical
            'robots'      => 'index, follow',
            'author'      => 'Eagles Seo Tools',
            'rating'      => 'General',                   // For parental content rating
        ],

        'webmaster_tags' => [
            'google'    => 'your-google-site-verification-code', // ✅ Replace with your actual code
            'bing'      => null,
            'alexa'     => null,
            'pinterest' => null,
            'yandex'    => null,
            'norton'    => null,
        ],
    ],

    // 🔹 OpenGraph for Facebook, LinkedIn, etc.
    'opengraph' => [
        'defaults' => [
            'title'       => 'Eagles Seo Tools',
            'description' => 'Discover Eagles Seo Tools news, tips, and property trends with Eagles Seo Tools.',
            'url'         => null,                         // Auto-detect current URL
            'type'        => 'website',                    // Default type
            'site_name'   => 'Eagles Seo Tools',
            'images'      => ['storage/settings/default-og-image.jpg'], // ✅ Replace with your default OG image
        ],
    ],

    // 🔹 Twitter Card Defaults
    'twitter' => [
        'defaults' => [
            'card' => 'summary_large_image',              // Twitter image card type
            'site' => '@EaglesSeoTools',                 // ✅ Replace with your actual Twitter handle
        ],
    ],

    // 🔹 JSON-LD Schema Defaults
    'json-ld' => [
        'defaults' => [
            'title'       => 'Eagles Seo Tools',
            'description' => 'Stay up-to-date with Eagles Seo Tools market news, home buying tips, and expert estate guidance.',
            'url'         => null,                         // Auto-use current
            'type'        => 'WebPage',
        ],
    ],
];
