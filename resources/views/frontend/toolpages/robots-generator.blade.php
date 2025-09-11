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
                <!-- Robots.txt Generator Tab -->
                <div class="tab-pane active" id="robots-generator">
                    <div class="tool-header">
                        <div class="tool-icon">
                            <i class="fas fa-cogs"></i>
                        </div>
                        <div class="tool-info">
                            <h3>Robots.txt Generator</h3>
                            <p>Create custom robots.txt files with templates, dynamic rules, and professional formatting</p>
                        </div>
                    </div>

                    <div class="generator-container">
                        <div class="card input-container">
                            <div class="card-header">
                                <i class="fas fa-cogs"></i>
                                <h2>Robots.txt Generator</h2>
                            </div>

                            <div class="generator-section">
                                <div class="generator-options">
                                    <div class="form-section">
                                        <div class="form-section-title">
                                            <i class="fas fa-template"></i>
                                            <h4>Quick Templates</h4>
                                        </div>
                                        <div class="template-buttons">
                                            <button class="btn btn-outline" id="template-basic">
                                                <i class="fas fa-file-alt"></i> Basic
                                            </button>
                                            <button class="btn btn-outline" id="template-strict">
                                                <i class="fas fa-shield-alt"></i> Strict
                                            </button>
                                            <button class="btn btn-outline" id="template-permissive">
                                                <i class="fas fa-unlock"></i> Permissive
                                            </button>
                                            <button class="btn btn-outline" id="template-ecommerce">
                                                <i class="fas fa-shopping-cart"></i> E-commerce
                                            </button>
                                        </div>
                                    </div>

                                    <div class="form-section">
                                        <div class="form-section-title">
                                            <i class="fas fa-robot"></i>
                                            <h4>User Agents</h4>
                                        </div>
                                        <div class="user-agents-list" id="user-agents-list">
                                            <div class="user-agent-item">
                                                <input type="text" class="form-control user-agent-input" value="*" placeholder="User-agent">
                                                <button type="button" class="btn btn-text remove-user-agent">
                                                    <i class="fas fa-times"></i>
                                                </button>
                                            </div>
                                        </div>
                                        <button type="button" class="btn btn-outline" id="add-user-agent">
                                            <i class="fas fa-plus"></i> Add User Agent
                                        </button>
                                    </div>

                                    <div class="form-section">
                                        <div class="form-section-title">
                                            <i class="fas fa-ban"></i>
                                            <h4>Disallow Rules</h4>
                                        </div>
                                        <div class="disallow-rules-list" id="disallow-rules-list">
                                            <div class="rule-item">
                                                <input type="text" class="form-control rule-input" placeholder="/admin/" value="/admin/">
                                                <button type="button" class="btn btn-text remove-rule">
                                                    <i class="fas fa-times"></i>
                                                </button>
                                            </div>
                                        </div>
                                        <button type="button" class="btn btn-outline" id="add-disallow-rule">
                                            <i class="fas fa-plus"></i> Add Disallow Rule
                                        </button>
                                    </div>

                                    <div class="form-section">
                                        <div class="form-section-title">
                                            <i class="fas fa-check"></i>
                                            <h4>Allow Rules</h4>
                                        </div>
                                        <div class="allow-rules-list" id="allow-rules-list">
                                            <div class="rule-item">
                                                <input type="text" class="form-control rule-input" placeholder="/public/" value="/">
                                                <button type="button" class="btn btn-text remove-rule">
                                                    <i class="fas fa-times"></i>
                                                </button>
                                            </div>
                                        </div>
                                        <button type="button" class="btn btn-outline" id="add-allow-rule">
                                            <i class="fas fa-plus"></i> Add Allow Rule
                                        </button>
                                    </div>

                                    <div class="form-section">
                                        <div class="form-section-title">
                                            <i class="fas fa-sitemap"></i>
                                            <h4>Sitemaps & Settings</h4>
                                        </div>
                                        <div class="form-group">
                                            <label for="sitemap-urls-input">Sitemap URLs (one per line)</label>
                                            <textarea id="sitemap-urls-input" class="form-control" rows="3" placeholder="https://example.com/sitemap.xml&#10;https://example.com/sitemap-news.xml"></textarea>
                                        </div>
                                        <div class="form-group">
                                            <label for="crawl-delay-input">Crawl Delay (seconds)</label>
                                            <input type="number" id="crawl-delay-input" class="form-control" placeholder="1" min="0" max="86400">
                                            <small class="form-text">Optional delay between requests (leave empty to omit)</small>
                                        </div>
                                        <div class="form-group">
                                            <label>
                                                <input type="checkbox" id="include-comments" checked>
                                                Include helpful comments
                                            </label>
                                        </div>
                                    </div>

                                    <div class="action-section">
                                        <button class="btn btn-primary" id="generate-robots-txt">
                                            <i class="fas fa-cogs"></i> Generate Robots.txt
                                        </button>
                                        <button class="btn btn-secondary" id="preview-robots">
                                            <i class="fas fa-eye"></i> Preview
                                        </button>
                                        <button class="btn btn-outline" id="clear-generator">
                                            <i class="fas fa-eraser"></i> Clear All
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="card output-container">
                            <div class="card-header">
                                <i class="fas fa-file-code"></i>
                                <h2>Generated Robots.txt</h2>
                            </div>

                            <div class="generated-output">
                                <div class="output-header">
                                    <h4>Your Robots.txt File</h4>
                                    <div class="output-actions">
                                        <button class="btn btn-success" id="download-robots-txt" style="display: none;">
                                            <i class="fas fa-download"></i> Download
                                        </button>
                                        <button class="btn btn-primary" id="copy-robots-txt" style="display: none;">
                                            <i class="fas fa-copy"></i> Copy
                                        </button>
                                    </div>
                                </div>
                                <div class="generated-content" id="generated-robots-output">
                                    <div class="placeholder-content">
                                        <i class="fas fa-robot"></i>
                                        <h3>Ready to Generate</h3>
                                        <p>Configure your robots.txt settings above and click "Generate Robots.txt" to create your custom robots.txt file.</p>

                                        <div class="generator-tips">
                                            <h4>Generator Tips:</h4>
                                            <ul>
                                                <li>Use quick templates for common configurations</li>
                                                <li>"*" user-agent applies to all web crawlers</li>
                                                <li>Disallow rules block access to specific paths</li>
                                                <li>Allow rules can override disallow rules</li>
                                                <li>Always include your sitemap URLs</li>
                                                <li>Test your generated robots.txt with our validator</li>
                                            </ul>
                                        </div>

                                        <div class="template-info">
                                            <h4>Template Options:</h4>
                                            <ul>
                                                <li><strong>Basic:</strong> Standard configuration for most websites</li>
                                                <li><strong>Strict:</strong> Enhanced security with comprehensive blocking</li>
                                                <li><strong>Permissive:</strong> Open access for maximum crawling</li>
                                                <li><strong>E-commerce:</strong> Specialized for online stores</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <pre class="code-output" id="robots-txt-output" style="display: none;"></pre>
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
                <h2>Robots.txt Generator Features</h2>
                <p>Professional robots.txt creation with advanced customization options</p>
            </div>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-template"></i>
                    </div>
                    <h3>Quick Templates</h3>
                    <p>Pre-configured templates for common website types and security levels</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-cogs"></i>
                    </div>
                    <h3>Dynamic Rules</h3>
                    <p>Add unlimited user agents, disallow/allow rules with real-time preview</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-download"></i>
                    </div>
                    <h3>Export Options</h3>
                    <p>Download as robots.txt file or copy to clipboard for immediate use</p>
                </div>
            </div>
        </div>
    </section>
@endsection
