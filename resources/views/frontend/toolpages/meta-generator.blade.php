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
                <!-- Meta Tag Generator Tab -->
                <div class="tab-pane active" id="meta-generator">
                    <div class="tool-header">
                        <div class="tool-icon">
                            <i class="fas fa-tags"></i>
                        </div>
                        <div class="tool-info">
                            <h3>Meta Tag Generator</h3>
                            <p>Generate comprehensive meta tags for SEO and social media optimization</p>
                        </div>
                    </div>

                    <div class="generator-container">
                        <div class="card input-container">
                            <div class="card-header">
                                <i class="fas fa-tags"></i>
                                <h2>Meta Tag Configuration</h2>
                            </div>

                            <div class="tool-content">
                                <div class="input-section">
                                    <div class="form-section">
                                        <div class="form-section-title">
                                            <i class="fas fa-info-circle"></i>
                                            <h4>Basic Meta Tags</h4>
                                        </div>
                                        <div class="form-group">
                                            <label for="meta-title">Title *</label>
                                            <input type="text" id="meta-title" class="form-control" placeholder="Page Title (50-60 characters)" maxlength="60" required>
                                            <small class="char-count" id="title-count">0/60 characters</small>
                                        </div>
                                        <div class="form-group">
                                            <label for="meta-description">Description *</label>
                                            <textarea id="meta-description" class="form-control" rows="3" placeholder="Page description (150-160 characters)" maxlength="160" required></textarea>
                                            <small class="char-count" id="description-count">0/160 characters</small>
                                        </div>
                                        <div class="form-group">
                                            <label for="meta-keywords">Keywords</label>
                                            <input type="text" id="meta-keywords" class="form-control" placeholder="keyword1, keyword2, keyword3">
                                            <small class="form-text">Separate keywords with commas</small>
                                        </div>
                                        <div class="form-group">
                                            <label for="meta-author">Author</label>
                                            <input type="text" id="meta-author" class="form-control" placeholder="Author Name">
                                        </div>
                                        <div class="form-group">
                                            <label for="meta-viewport">Viewport</label>
                                            <input type="text" id="meta-viewport" class="form-control" value="width=device-width, initial-scale=1.0" placeholder="width=device-width, initial-scale=1.0">
                                        </div>
                                    </div>

                                    <div class="form-section">
                                        <div class="form-section-title">
                                            <i class="fab fa-facebook"></i>
                                            <h4>Open Graph (Facebook)</h4>
                                        </div>
                                        <div class="form-group">
                                            <label for="og-title">OG Title</label>
                                            <input type="text" id="og-title" class="form-control" placeholder="Open Graph Title">
                                            <small class="form-text">Leave empty to use basic title</small>
                                        </div>
                                        <div class="form-group">
                                            <label for="og-description">OG Description</label>
                                            <textarea id="og-description" class="form-control" rows="2" placeholder="Open Graph Description"></textarea>
                                            <small class="form-text">Leave empty to use basic description</small>
                                        </div>
                                        <div class="form-group">
                                            <label for="og-image">OG Image URL</label>
                                            <input type="url" id="og-image" class="form-control" placeholder="https://example.com/image.jpg">
                                            <small class="form-text">Recommended size: 1200x630 pixels</small>
                                        </div>
                                        <div class="form-group">
                                            <label for="og-url">OG URL</label>
                                            <input type="url" id="og-url" class="form-control" placeholder="https://example.com/page">
                                        </div>
                                        <div class="form-group">
                                            <label for="og-type">OG Type</label>
                                            <select id="og-type" class="form-control">
                                                <option value="website">Website</option>
                                                <option value="article">Article</option>
                                                <option value="product">Product</option>
                                                <option value="video">Video</option>
                                                <option value="book">Book</option>
                                                <option value="profile">Profile</option>
                                            </select>
                                        </div>
                                        <div class="form-group">
                                            <label for="og-site-name">Site Name</label>
                                            <input type="text" id="og-site-name" class="form-control" placeholder="Your Website Name">
                                        </div>
                                    </div>

                                    <div class="form-section">
                                        <div class="form-section-title">
                                            <i class="fab fa-twitter"></i>
                                            <h4>Twitter Cards</h4>
                                        </div>
                                        <div class="form-group">
                                            <label for="twitter-card">Card Type</label>
                                            <select id="twitter-card" class="form-control">
                                                <option value="summary">Summary</option>
                                                <option value="summary_large_image">Summary Large Image</option>
                                                <option value="app">App</option>
                                                <option value="player">Player</option>
                                            </select>
                                        </div>
                                        <div class="form-group">
                                            <label for="twitter-title">Twitter Title</label>
                                            <input type="text" id="twitter-title" class="form-control" placeholder="Twitter Title">
                                            <small class="form-text">Leave empty to use basic title</small>
                                        </div>
                                        <div class="form-group">
                                            <label for="twitter-description">Twitter Description</label>
                                            <textarea id="twitter-description" class="form-control" rows="2" placeholder="Twitter Description"></textarea>
                                            <small class="form-text">Leave empty to use basic description</small>
                                        </div>
                                        <div class="form-group">
                                            <label for="twitter-image">Twitter Image</label>
                                            <input type="url" id="twitter-image" class="form-control" placeholder="https://example.com/twitter-image.jpg">
                                            <small class="form-text">Recommended size: 1200x600 pixels</small>
                                        </div>
                                        <div class="form-group">
                                            <label for="twitter-site">Twitter Site</label>
                                            <input type="text" id="twitter-site" class="form-control" placeholder="@username">
                                        </div>
                                        <div class="form-group">
                                            <label for="twitter-creator">Twitter Creator</label>
                                            <input type="text" id="twitter-creator" class="form-control" placeholder="@author">
                                        </div>
                                    </div>

                                    <div class="form-section">
                                        <div class="form-section-title">
                                            <i class="fas fa-cog"></i>
                                            <h4>Additional Options</h4>
                                        </div>
                                        <div class="form-group">
                                            <label for="canonical-url">Canonical URL</label>
                                            <input type="url" id="canonical-url" class="form-control" placeholder="https://example.com/canonical-page">
                                            <small class="form-text">Prevents duplicate content issues</small>
                                        </div>
                                        <div class="form-group">
                                            <label for="robots-meta">Robots Meta</label>
                                            <select id="robots-meta" class="form-control">
                                                <option value="index, follow">Index, Follow (Default)</option>
                                                <option value="noindex, follow">No Index, Follow</option>
                                                <option value="index, nofollow">Index, No Follow</option>
                                                <option value="noindex, nofollow">No Index, No Follow</option>
                                            </select>
                                        </div>
                                        <div class="form-group">
                                            <label>
                                                <input type="checkbox" id="include-charset">
                                                Include charset meta tag
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <div class="action-section">
                                    <button class="btn btn-primary" id="generate-meta">
                                        <i class="fas fa-code"></i> Generate Meta Tags
                                    </button>
                                    <button class="btn btn-secondary" id="auto-fill-meta">
                                        <i class="fas fa-magic"></i> Auto-fill from Basic
                                    </button>
                                    <button class="btn btn-outline" id="clear-form">
                                        <i class="fas fa-eraser"></i> Clear Form
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div class="card output-container">
                            <div class="card-header">
                                <i class="fas fa-code"></i>
                                <h2>Generated Meta Tags</h2>
                            </div>

                            <div class="result-section" id="meta-result">
                                <div class="result-content" id="meta-output-container">
                                    <div class="placeholder-content">
                                        <i class="fas fa-tags"></i>
                                        <h3>Ready to Generate</h3>
                                        <p>Fill in the meta tag information above and click "Generate Meta Tags" to create your HTML meta tags.</p>

                                        <div class="meta-tips">
                                            <h4>Meta Tag Best Practices:</h4>
                                            <ul>
                                                <li>Keep titles between 50-60 characters for optimal display</li>
                                                <li>Write descriptions between 150-160 characters</li>
                                                <li>Use unique titles and descriptions for each page</li>
                                                <li>Include target keywords naturally in title and description</li>
                                                <li>Use high-quality images for social media sharing</li>
                                                <li>Test your meta tags with social media preview tools</li>
                                            </ul>
                                        </div>

                                        <div class="meta-examples">
                                            <h4>What You'll Get:</h4>
                                            <ul>
                                                <li><strong>Basic Meta Tags:</strong> Title, description, keywords, author</li>
                                                <li><strong>Open Graph Tags:</strong> Facebook and social media optimization</li>
                                                <li><strong>Twitter Cards:</strong> Enhanced Twitter sharing appearance</li>
                                                <li><strong>SEO Tags:</strong> Canonical URL, robots directives</li>
                                                <li><strong>Technical Tags:</strong> Charset, viewport configuration</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <pre class="code-output" id="meta-output" style="display: none;"></pre>
                                </div>
                                <div class="action-buttons" id="meta-actions" style="display: none;">
                                    <button class="btn btn-success" id="download-meta">
                                        <i class="fas fa-download"></i> Download HTML
                                    </button>
                                    <button class="btn btn-primary" id="copy-meta">
                                        <i class="fas fa-copy"></i> Copy Tags
                                    </button>
                                    <button class="btn btn-secondary" id="preview-meta">
                                        <i class="fas fa-eye"></i> Preview
                                    </button>
                                    <button class="btn btn-outline" id="clear-output">
                                        <i class="fas fa-eraser"></i> Clear Output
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
                <h2>Meta Tag Generation Features</h2>
                <p>Complete meta tag solution for SEO and social media optimization</p>
            </div>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-search"></i>
                    </div>
                    <h3>SEO Optimized</h3>
                    <p>Generate SEO-friendly meta tags that improve search engine rankings</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-share-alt"></i>
                    </div>
                    <h3>Social Ready</h3>
                    <p>Create Open Graph and Twitter Card tags for better social sharing</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-magic"></i>
                    </div>
                    <h3>Auto-Fill</h3>
                    <p>Automatically populate social media tags from basic meta information</p>
                </div>
            </div>
        </div>
    </section>

@endsection
