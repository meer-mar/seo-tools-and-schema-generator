@extends('includes.web')

{{-- @section --}}
@section('content')
<!-- Features Hero -->
    <section class="features-hero">
        <div class="features-container">
            <h1>{{$page->title}}</h1>
            <p>{!!$page->page_desc!!}</p>
        </div>
    </section>

    <!-- SEO Tools Categories -->
    <section class="features-container">
        <div class="schema-categories">
            <!-- Schema Generator -->
            <div class="schema-category">
                <div class="category-icon">
                    <i class="fas fa-code-branch"></i>
                </div>
                <h3 class="category-title">Schema Markup Generator</h3>
                <p class="category-description">Generate structured data markup for multiple content types to improve search engine visibility and rich snippets.</p>
                <ul class="features-list">
                    <li><i class="fas fa-check-circle"></i> Article schema with author & publisher</li>
                    <li><i class="fas fa-check-circle"></i> Book schema with ISBN & ratings</li>
                    <li><i class="fas fa-check-circle"></i> Event schema with dates & locations</li>
                    <li><i class="fas fa-check-circle"></i> FAQ schema for rich results</li>
                    <li><i class="fas fa-check-circle"></i> Recipe schema with cook times</li>
                    <li><i class="fas fa-check-circle"></i> Video schema with thumbnails</li>
                    <li><i class="fas fa-check-circle"></i> JSON-LD format output</li>
                    <li><i class="fas fa-check-circle"></i> Copy & validate functionality</li>
                </ul>
            </div>

            <!-- Robots.txt Validator -->
            <div class="schema-category">
                <div class="category-icon">
                    <i class="fas fa-robot"></i>
                </div>
                <h3 class="category-title">Robots.txt Validator</h3>
                <p class="category-description">Validate and test your robots.txt file to ensure proper search engine crawling directives and avoid indexing issues.</p>
                <ul class="features-list">
                    <li><i class="fas fa-check-circle"></i> Real-time syntax validation</li>
                    <li><i class="fas fa-check-circle"></i> URL path testing</li>
                    <li><i class="fas fa-check-circle"></i> User-agent specific rules</li>
                    <li><i class="fas fa-check-circle"></i> Sitemap directive support</li>
                    <li><i class="fas fa-check-circle"></i> Error highlighting & suggestions</li>
                    <li><i class="fas fa-check-circle"></i> Sample robots.txt templates</li>
                    <li><i class="fas fa-check-circle"></i> Download validated file</li>
                    <li><i class="fas fa-check-circle"></i> Best practices guidance</li>
                </ul>
            </div>

            <!-- Sitemap Generator -->
            <div class="schema-category">
                <div class="category-icon">
                    <i class="fas fa-sitemap"></i>
                </div>
                <h3 class="category-title">XML Sitemap Generator</h3>
                <p class="category-description">Create professional XML sitemaps to help search engines discover and index your website pages more effectively.</p>
                <ul class="features-list">
                    <li><i class="fas fa-check-circle"></i> Multiple URL input support</li>
                    <li><i class="fas fa-check-circle"></i> Change frequency settings</li>
                    <li><i class="fas fa-check-circle"></i> Priority level configuration</li>
                    <li><i class="fas fa-check-circle"></i> Last modification dates</li>
                    <li><i class="fas fa-check-circle"></i> XML format validation</li>
                    <li><i class="fas fa-check-circle"></i> Instant download capability</li>
                    <li><i class="fas fa-check-circle"></i> Copy to clipboard function</li>
                    <li><i class="fas fa-check-circle"></i> SEO-optimized structure</li>
                </ul>
            </div>

            <!-- Meta Tag Generator -->
            <div class="schema-category">
                <div class="category-icon">
                    <i class="fas fa-tags"></i>
                </div>
                <h3 class="category-title">Meta Tag Generator</h3>
                <p class="category-description">Generate comprehensive meta tags including Open Graph and Twitter Cards for better social media sharing and SEO.</p>
                <ul class="features-list">
                    <li><i class="fas fa-check-circle"></i> Basic meta tags (title, description, keywords)</li>
                    <li><i class="fas fa-check-circle"></i> Open Graph tags for Facebook</li>
                    <li><i class="fas fa-check-circle"></i> Twitter Card meta tags</li>
                    <li><i class="fas fa-check-circle"></i> Character count validation</li>
                    <li><i class="fas fa-check-circle"></i> SEO length recommendations</li>
                    <li><i class="fas fa-check-circle"></i> Real-time preview</li>
                    <li><i class="fas fa-check-circle"></i> Copy individual or all tags</li>
                    <li><i class="fas fa-check-circle"></i> Mobile-optimized viewport tags</li>
                </ul>
            </div>
        </div>
    </section>

    <!-- Additional Features Section -->
    <section class="features-container" style="margin-top: 60px;">
        <div class="additional-features">
            <h2 style="text-align: center; margin-bottom: 40px; color: var(--primary);">Why Choose Our SEO Tools Suite?</h2>
            <div class="feature-grid">
                <div class="feature-item">
                    <div class="feature-icon">
                        <i class="fas fa-bolt"></i>
                    </div>
                    <h4>Lightning Fast</h4>
                    <p>Generate results instantly with our optimized algorithms and clean interface.</p>
                </div>
                <div class="feature-item">
                    <div class="feature-icon">
                        <i class="fas fa-mobile-alt"></i>
                    </div>
                    <h4>Mobile Responsive</h4>
                    <p>Use our tools seamlessly across all devices with our responsive design.</p>
                </div>
                <div class="feature-item">
                    <div class="feature-icon">
                        <i class="fas fa-shield-alt"></i>
                    </div>
                    <h4>Privacy Focused</h4>
                    <p>All processing happens client-side. Your data never leaves your browser.</p>
                </div>
                <div class="feature-item">
                    <div class="feature-icon">
                        <i class="fas fa-copy"></i>
                    </div>
                    <h4>Easy Copy & Export</h4>
                    <p>One-click copying and file downloads for seamless integration.</p>
                </div>
                <div class="feature-item">
                    <div class="feature-icon">
                        <i class="fas fa-check-double"></i>
                    </div>
                    <h4>Validation Built-in</h4>
                    <p>Real-time validation ensures your output is always correct and compliant.</p>
                </div>
                <div class="feature-item">
                    <div class="feature-icon">
                        <i class="fas fa-palette"></i>
                    </div>
                    <h4>Modern Interface</h4>
                    <p>Beautiful, intuitive design that makes SEO optimization enjoyable.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
        <div class="cta-content">
            <h2>Ready to Optimize Your Website?</h2>
            <p>Start using our professional SEO tools suite today and improve your search engine visibility, rankings, and user experience.</p>
            <a href="{{route('home')}}" class="btn btn-primary" style="margin-top: 20px;">Start Using Tools</a>
        </div>
    </section>

@endsection
