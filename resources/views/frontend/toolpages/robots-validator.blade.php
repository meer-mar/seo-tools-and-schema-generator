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
                <!-- Robots.txt Validator Tab -->
                <div class="tab-pane active" id="robots-validator">
                    <div class="tool-header">
                        <div class="tool-icon">
                            <i class="fas fa-robot"></i>
                        </div>
                        <div class="tool-info">
                            <h3>Robots.txt Validator</h3>
                            <p>Validate and test your robots.txt file for proper syntax and crawling directives</p>
                        </div>
                    </div>

                    <div class="generator-container">
                        <div class="card input-container">
                            <div class="card-header">
                                <i class="fas fa-shield-check"></i>
                                <h2>Robots.txt Validator</h2>
                            </div>

                            <div class="tool-content">
                                <div class="input-section">
                                    <div class="form-group">
                                        <label for="robots-url">Website URL</label>
                                        <input type="url" id="robots-url" class="form-control" placeholder="https://example.com">
                                        <small class="form-text">Enter your website URL to fetch existing robots.txt</small>
                                    </div>
                                    <div class="form-group">
                                        <label for="robots-content">Robots.txt Content</label>
                                        <textarea id="robots-content" class="form-control" rows="12" placeholder="User-agent: *&#10;Disallow: /admin/&#10;Disallow: /private/&#10;Allow: /&#10;&#10;User-agent: Googlebot&#10;Allow: /&#10;&#10;Sitemap: https://example.com/sitemap.xml"></textarea>
                                        <small class="form-text">Paste your robots.txt content or it will be fetched from the URL above</small>
                                    </div>
                                    <div class="form-group">
                                        <label for="test-url">Test URL (optional)</label>
                                        <input type="url" id="test-url" class="form-control" placeholder="https://example.com/page-to-test">
                                        <small class="form-text">Test if a specific URL is allowed or blocked</small>
                                    </div>
                                    <div class="form-group">
                                        <label for="user-agent">User Agent</label>
                                        <select id="user-agent" class="form-control">
                                            <option value="*">* (All crawlers)</option>
                                            <option value="Googlebot">Googlebot</option>
                                            <option value="Bingbot">Bingbot</option>
                                            <option value="Slurp">Yahoo Slurp</option>
                                            <option value="DuckDuckBot">DuckDuckBot</option>
                                            <option value="Baiduspider">Baiduspider</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="action-section">
                                    <button class="btn btn-primary" id="validate-robots">
                                        <i class="fas fa-check-circle"></i> Validate Robots.txt
                                    </button>
                                    <button class="btn btn-secondary" id="fetch-robots">
                                        <i class="fas fa-download"></i> Fetch from URL
                                    </button>
                                    <button class="btn btn-outline" id="test-url-btn">
                                        <i class="fas fa-vial"></i> Test URL Access
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div class="card output-container">
                            <div class="card-header">
                                <i class="fas fa-clipboard-check"></i>
                                <h2>Validation Results</h2>
                            </div>

                            <div class="result-section" id="validation-results">
                                <div class="result-content" id="validation-output-container">
                                    <div class="placeholder-content">
                                        <i class="fas fa-search"></i>
                                        <h3>Ready to Validate</h3>
                                        <p>Enter your robots.txt content above and click "Validate Robots.txt" to check for syntax errors and compliance issues.</p>

                                        <div class="validation-tips">
                                            <h4>Validation Features:</h4>
                                            <ul>
                                                <li><strong>Syntax Check:</strong> Validates proper robots.txt format and structure</li>
                                                <li><strong>Directive Analysis:</strong> Checks User-agent, Disallow, Allow, and Sitemap directives</li>
                                                <li><strong>URL Testing:</strong> Tests specific URLs against your robots.txt rules</li>
                                                <li><strong>Best Practices:</strong> Identifies potential improvements and warnings</li>
                                                <li><strong>Crawler Simulation:</strong> Simulates how different crawlers interpret your rules</li>
                                                <li><strong>Error Detection:</strong> Finds common mistakes and formatting issues</li>
                                            </ul>
                                        </div>

                                        <div class="validation-examples">
                                            <h4>Common Issues Detected:</h4>
                                            <ul>
                                                <li>Missing or invalid User-agent directives</li>
                                                <li>Incorrect path formatting in Disallow/Allow rules</li>
                                                <li>Invalid sitemap URLs</li>
                                                <li>Conflicting Allow/Disallow rules</li>
                                                <li>Unsupported directives or syntax errors</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div class="validation-output" id="validation-output" style="display: none;">
                                        <div class="validation-summary" id="validation-summary"></div>
                                        <div class="validation-details" id="validation-details"></div>
                                        <div class="url-test-result" id="url-test-result" style="display: none;"></div>
                                    </div>
                                </div>
                                <div class="action-buttons" id="validation-actions" style="display: none;">
                                    <button class="btn btn-success" id="download-report">
                                        <i class="fas fa-download"></i> Download Report
                                    </button>
                                    <button class="btn btn-primary" id="copy-report">
                                        <i class="fas fa-copy"></i> Copy Report
                                    </button>
                                    <button class="btn btn-outline" id="clear-results">
                                        <i class="fas fa-eraser"></i> Clear Results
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
                <h2>Robots.txt Validation Features</h2>
                <p>Comprehensive validation and testing for your robots.txt file</p>
            </div>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-check-double"></i>
                    </div>
                    <h3>Syntax Validation</h3>
                    <p>Check for proper robots.txt syntax and formatting errors</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-search-plus"></i>
                    </div>
                    <h3>URL Testing</h3>
                    <p>Test specific URLs to see if they're allowed or blocked</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-download"></i>
                    </div>
                    <h3>Auto Fetch</h3>
                    <p>Automatically fetch robots.txt from any website URL</p>
                </div>
            </div>
        </div>
    </section>
@endsection
