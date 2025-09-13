<div class="tab-navigation">
    <a href="{{ route('schemagenerator') }}"
       class="tab-btn {{ Route::is('schemagenerator') ? 'active' : '' }}">
        <i class="fas fa-code-branch"></i>
        <span>Schema Generator</span>
    </a>

    <a href="{{ route('robotsvalidator') }}"
       class="tab-btn {{ Route::is('robotsvalidator') ? 'active' : '' }}">
        <i class="fas fa-shield-check"></i>
        <span>Robots.txt Validator</span>
    </a>

    <a href="{{ route('robotsgenerator') }}"
       class="tab-btn {{ Route::is('robotsgenerator') ? 'active' : '' }}">
        <i class="fas fa-cogs"></i>
        <span>Robots.txt Generator</span>
    </a>

    <a href="{{ route('sitemapgenerator') }}"
       class="tab-btn {{ Route::is('sitemapgenerator') ? 'active' : '' }}">
        <i class="fas fa-sitemap"></i>
        <span>Sitemap Generator</span>
    </a>

    <a href="{{ route('metagenerator') }}"
       class="tab-btn {{ Route::is('metagenerator') ? 'active' : '' }}">
        <i class="fas fa-tags"></i>
        <span>Meta Tag Generator</span>
    </a>
</div>
