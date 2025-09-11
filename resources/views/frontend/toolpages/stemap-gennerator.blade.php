@extends('includes.web')

{{-- @section --}}
@section('content')
    <!-- Hero Section -->
    @include('includes.hero-section')

    <!-- Main Tools Section -->
    <section class="main-tools">
        <div class="container">
            <!-- Tab Navigation -->
            @include('includes.tabs-navigation')
      <!-- Tab Content -->
            <div class="tab-content">
                <!-- Sitemap Generator Tab -->
                <div class="tab-pane active" id="sitemap-generator">
                    <div class="tool-header">
                        <div class="tool-icon">
                            <i class="fas fa-sitemap"></i>
                        </div>
                        <div class="tool-info">
                            <h3>Sitemap.xml Generator</h3>
                            <p>Generate XML sitemaps for better search engine indexing and crawling</p>
                        </div>
                    </div>

                    <div class="generator-container">
                        <div class="card input-container">
                            <div class="card-header">
                                <i class="fas fa-sitemap"></i>
                                <h2>Sitemap Configuration</h2>
                            </div>

                            <div class="tool-content">
                                <div class="input-section">
                                    <div class="form-group">
                                        <label for="sitemap-domain">Website Domain *</label>
                                        <input type="url" id="sitemap-domain" class="form-control" placeholder="https://example.com" required>
                                        <small class="form-text">Enter your website's base URL</small>
                                    </div>
                                    <div class="form-group">
                                        <label for="sitemap-urls">URLs (one per line) *</label>
                                        <textarea id="sitemap-urls" class="form-control" rows="10" placeholder="/&#10;/about&#10;/contact&#10;/blog&#10;/products&#10;/services&#10;/blog/post-1&#10;/blog/post-2" required></textarea>
                                        <small class="form-text">Enter relative URLs starting with "/" or full URLs</small>
                                    </div>
                                    <div class="form-row">
                                        <div class="form-group">
                                            <label for="sitemap-changefreq">Default Change Frequency</label>
                                            <select id="sitemap-changefreq" class="form-control">
                                                <option value="always">Always</option>
                                                <option value="hourly">Hourly</option>
                                                <option value="daily">Daily</option>
                                                <option value="weekly" selected>Weekly</option>
                                                <option value="monthly">Monthly</option>
                                                <option value="yearly">Yearly</option>
                                                <option value="never">Never</option>
                                            </select>
                                        </div>
                                        <div class="form-group">
                                            <label for="sitemap-priority">Default Priority</label>
                                            <select id="sitemap-priority" class="form-control">
                                                <option value="1.0">1.0 (Highest)</option>
                                                <option value="0.9">0.9</option>
                                                <option value="0.8" selected>0.8 (High)</option>
                                                <option value="0.7">0.7</option>
                                                <option value="0.6">0.6 (Medium)</option>
                                                <option value="0.5">0.5</option>
                                                <option value="0.4">0.4 (Low)</option>
                                                <option value="0.3">0.3</option>
                                                <option value="0.2">0.2 (Lowest)</option>
                                                <option value="0.1">0.1</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div class="form-group">
                                        <label>
                                            <input type="checkbox" id="include-lastmod" checked>
                                            Include last modification date (current date)
                                        </label>
                                    </div>
                                    <div class="form-group">
                                        <label>
                                            <input type="checkbox" id="auto-discover">
                                            Auto-discover URLs from domain (experimental)
                                        </label>
                                    </div>
                                </div>
                                <div class="action-section">
                                    <button class="btn btn-primary" id="generate-sitemap">
                                        <i class="fas fa-code"></i> Generate Sitemap
                                    </button>
                                    <button class="btn btn-success" id="download-sitemap" style="display: none;">
                                        <i class="fas fa-download"></i> Download XML
                                    </button>
                                    <button class="btn btn-outline" id="validate-sitemap" style="display: none;">
                                        <i class="fas fa-check-circle"></i> Validate XML
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div class="card output-container">
                            <div class="card-header">
                                <i class="fas fa-code"></i>
                                <h2>Generated Sitemap</h2>
                            </div>

                            <div class="result-section" id="sitemap-result">
                                <div class="result-content" id="sitemap-output-container">
                                    <div class="placeholder-content">
                                        <i class="fas fa-sitemap"></i>
                                        <h3>Ready to Generate</h3>
                                        <p>Configure your sitemap settings above and click "Generate Sitemap" to create your XML sitemap.</p>

                                        <div class="sitemap-tips">
                                            <h4>Sitemap Best Practices:</h4>
                                            <ul>
                                                <li>Include all important pages of your website</li>
                                                <li>Set higher priority (0.8-1.0) for important pages</li>
                                                <li>Use appropriate change frequency based on content updates</li>
                                                <li>Keep sitemaps under 50MB and 50,000 URLs</li>
                                                <li>Submit your sitemap to Google Search Console</li>
                                                <li>Reference your sitemap in robots.txt</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <pre class="code-output" id="sitemap-output" style="display: none;"></pre>
                                </div>
                                <div class="action-buttons" id="sitemap-actions" style="display: none;">
                                    <button class="btn btn-primary" id="copy-sitemap">
                                        <i class="fas fa-copy"></i> Copy XML
                                    </button>
                                    <button class="btn btn-outline" id="format-sitemap">
                                        <i class="fas fa-indent"></i> Format XML
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>


    <!-- Features Section -->
    <section class="features">
        <div class="container">
            <div class="section-header">
                <h2>Sitemap Generation Features</h2>
                <p>Professional XML sitemap generation with advanced options</p>
            </div>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-code"></i>
                    </div>
                    <h3>Valid XML</h3>
                    <p>Generate properly formatted XML sitemaps that comply with sitemap protocol</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-cogs"></i>
                    </div>
                    <h3>Customizable</h3>
                    <p>Set custom priorities, change frequencies, and modification dates</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-download"></i>
                    </div>
                    <h3>Easy Export</h3>
                    <p>Download your sitemap as XML file ready for upload to your server</p>
                </div>
            </div>
        </div>
    </section>
@endsection
