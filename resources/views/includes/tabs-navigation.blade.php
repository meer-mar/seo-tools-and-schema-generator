<div class="tab-navigation">
    <a href="{{ route('schemagenerator') }}"
       class="tab-btn {{ request()->routeIs('schemagenerator') ? 'active' : '' }}">
        <i class="fas fa-code-branch"></i>
        <span>Schema Generator</span>
    </a>

    <a href="{{ route('robotsvalidator') }}"
       class="tab-btn {{ Route::currentRouteName() === 'robotsvalidator' ? 'active' : '' }}">
        <i class="fas fa-shield-check"></i>
        <span>Robots.txt Validator</span>
    </a>

    <a href="{{ route('robotsgenerator') }}"
       class="tab-btn {{ Route::currentRouteName() === 'robotsgenerator' ? 'active' : '' }}">
        <i class="fas fa-cogs"></i>
        <span>Robots.txt Generator</span>
    </a>

    <a href="{{ route('sitemapgenerator') }}"
       class="tab-btn {{ Route::currentRouteName() === 'sitemapgenerator' ? 'active' : '' }}">
        <i class="fas fa-sitemap"></i>
        <span>Sitemap Generator</span>
    </a>

    <a href="{{ route('metagenerator') }}"
       class="tab-btn {{ Route::currentRouteName() === 'metagenerator' ? 'active' : '' }}">
        <i class="fas fa-tags"></i>
        <span>Meta Tag Generator</span>
    </a>
</div>

