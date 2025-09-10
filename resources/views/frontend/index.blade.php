@extends('includes.web')

{{-- @section --}}
@section('content')
    <!-- Hero Section -->
    <section class="hero">
        <div class="floating-icons">
            <div class="floating-icon"><i class="fas fa-cube"></i></div>
            <div class="floating-icon"><i class="fas fa-database"></i></div>
            <div class="floating-icon"><i class="fas fa-code"></i></div>
            <div class="floating-icon"><i class="fas fa-link"></i></div>
            <div class="floating-icon"><i class="fas fa-bolt"></i></div>
            <div class="floating-icon"><i class="fas fa-globe"></i></div>
        </div>

        <div class="shape-3d"></div>
        <div class="shape-3d"></div>

        <div class="container hero-content">
            <h1>Advanced Schema Generator</h1>
            <p>Create structured data markup easily with our Web3-inspired tool. Improve your SEO and visibility in search
                results with JSON-LD code generation.</p>
            <button class="btn btn-primary">Generate Schema</button>
        </div>
    </section>

    <!-- Generator Section -->
    <section class="generator">
        <div class="container">
            <div class="schema-type-selector">
                <div class="schema-type active" data-type="article">
                    <i class="fas fa-article"></i>
                    <span>Article</span>
                </div>
                <div class="schema-type" data-type="book">
                    <i class="fas fa-book"></i>
                    <span>Book</span>
                </div>
                <div class="schema-type" data-type="event">
                    <i class="fas fa-calendar-day"></i>
                    <span>Event</span>
                </div>
                <div class="schema-type" data-type="product">
                    <i class="fas fa-tag"></i>
                    <span>Product</span>
                </div>
                <div class="schema-type" data-type="recipe">
                    <i class="fas fa-utensils"></i>
                    <span>Recipe</span>
                </div>
                <div class="schema-type" data-type="video">
                    <i class="fas fa-video"></i>
                    <span>Video</span>
                </div>
                <div class="schema-type" data-type="faq">
                    <i class="fas fa-question-circle"></i>
                    <span>FAQ</span>
                </div>
            </div>

            <div class="generator-container">
                <div class="card input-container">
                    <div class="card-header">
                        <i class="fas fa-pencil-alt"></i>
                        <h2>Input Details</h2>
                    </div>

                    <!-- Article Form -->
                    <div id="article-form" class="schema-form">
                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-info-circle"></i>
                                <h3>Basic Information</h3>
                            </div>
                            <div class="form-group">
                                <label for="article-headline">Headline *</label>
                                <input type="text" id="article-headline" class="form-control"
                                    placeholder="Article headline" required>
                            </div>
                            <div class="form-group">
                                <label for="article-description">Description</label>
                                <textarea id="article-description" class="form-control" rows="3" placeholder="Article description"></textarea>
                            </div>
                            <div class="form-group">
                                <label for="article-author">Author *</label>
                                <input type="text" id="article-author" class="form-control" placeholder="Author name"
                                    required>
                            </div>
                            <div class="form-group">
                                <label for="article-date">Date Published *</label>
                                <input type="date" id="article-date" class="form-control" required>
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-image"></i>
                                <h3>Media</h3>
                            </div>
                            <div class="form-group">
                                <label for="article-image">Image URL *</label>
                                <input type="url" id="article-image" class="form-control"
                                    placeholder="https://example.com/image.jpg" required>
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-newspaper"></i>
                                <h3>Publisher</h3>
                            </div>
                            <div class="form-group">
                                <label for="article-publisher">Publisher Name *</label>
                                <input type="text" id="article-publisher" class="form-control"
                                    placeholder="Publisher name" required>
                            </div>
                            <div class="form-group">
                                <label for="article-publisher-logo">Publisher Logo URL</label>
                                <input type="url" id="article-publisher-logo" class="form-control"
                                    placeholder="https://example.com/logo.jpg">
                            </div>
                        </div>
                    </div>

                    <!-- Book Form -->
                    <div id="book-form" class="schema-form" style="display: none;">
                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-info-circle"></i>
                                <h3>Book Information</h3>
                            </div>
                            <div class="form-group">
                                <label for="book-name">Book Title *</label>
                                <input type="text" id="book-name" class="form-control" placeholder="Book title"
                                    required>
                            </div>
                            <div class="form-group">
                                <label for="book-author">Author *</label>
                                <input type="text" id="book-author" class="form-control" placeholder="Author name"
                                    required>
                            </div>
                            <div class="form-group">
                                <label for="book-isbn">ISBN</label>
                                <input type="text" id="book-isbn" class="form-control" placeholder="ISBN number">
                            </div>
                            <div class="form-group">
                                <label for="book-date">Date Published *</label>
                                <input type="date" id="book-date" class="form-control" required>
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-image"></i>
                                <h3>Media</h3>
                            </div>
                            <div class="form-group">
                                <label for="book-image">Cover Image URL *</label>
                                <input type="url" id="book-image" class="form-control"
                                    placeholder="https://example.com/cover.jpg" required>
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-building"></i>
                                <h3>Publisher</h3>
                            </div>
                            <div class="form-group">
                                <label for="book-publisher">Publisher Name</label>
                                <input type="text" id="book-publisher" class="form-control"
                                    placeholder="Publisher name">
                            </div>
                            <div class="form-group">
                                <label for="book-format">Book Format</label>
                                <select id="book-format" class="form-control">
                                    <option value="Hardcover">Hardcover</option>
                                    <option value="Paperback">Paperback</option>
                                    <option value="EBook">EBook</option>
                                    <option value="Audiobook">Audiobook</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <!-- Event Form -->
                    <div id="event-form" class="schema-form" style="display: none;">
                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-info-circle"></i>
                                <h3>Event Information</h3>
                            </div>
                            <div class="form-group">
                                <label for="event-name">Event Name *</label>
                                <input type="text" id="event-name" class="form-control" placeholder="Event name"
                                    required>
                            </div>
                            <div class="form-group">
                                <label for="event-start-date">Start Date & Time *</label>
                                <input type="datetime-local" id="event-start-date" class="form-control" required>
                            </div>
                            <div class="form-group">
                                <label for="event-end-date">End Date & Time *</label>
                                <input type="datetime-local" id="event-end-date" class="form-control" required>
                            </div>
                            <div class="form-group">
                                <label for="event-description">Description</label>
                                <textarea id="event-description" class="form-control" rows="3" placeholder="Event description"></textarea>
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-map-marker-alt"></i>
                                <h3>Location</h3>
                            </div>
                            <div class="form-group">
                                <label for="event-location-name">Location Name *</label>
                                <input type="text" id="event-location-name" class="form-control"
                                    placeholder="Venue name" required>
                            </div>
                            <div class="form-group">
                                <label for="event-address">Address</label>
                                <input type="text" id="event-address" class="form-control"
                                    placeholder="Street address">
                            </div>
                            <div class="form-group">
                                <label for="event-city">City</label>
                                <input type="text" id="event-city" class="form-control" placeholder="City">
                            </div>
                            <div class="form-group">
                                <label for="event-country">Country</label>
                                <input type="text" id="event-country" class="form-control" placeholder="Country">
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-ticket-alt"></i>
                                <h3>Ticketing</h3>
                            </div>
                            <div class="form-group">
                                <label for="event-offer-url">Ticket URL</label>
                                <input type="url" id="event-offer-url" class="form-control"
                                    placeholder="https://example.com/tickets">
                            </div>
                            <div class="form-group">
                                <label for="event-price">Price</label>
                                <input type="number" id="event-price" class="form-control" placeholder="0.00"
                                    step="0.01">
                            </div>
                            <div class="form-group">
                                <label for="event-currency">Currency</label>
                                <select id="event-currency" class="form-control">
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="GBP">GBP</option>
                                    <option value="JPY">JPY</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <!-- Product Form -->
                    <div id="product-form" class="schema-form" style="display: none;">
                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-info-circle"></i>
                                <h3>Product Information</h3>
                            </div>
                            <div class="form-group">
                                <label for="product-name">Product Name *</label>
                                <input type="text" id="product-name" class="form-control" placeholder="Product name"
                                    required>
                            </div>
                            <div class="form-group">
                                <label for="product-description">Description</label>
                                <textarea id="product-description" class="form-control" rows="3" placeholder="Product description"></textarea>
                            </div>
                            <div class="form-group">
                                <label for="product-brand">Brand</label>
                                <input type="text" id="product-brand" class="form-control" placeholder="Brand name">
                            </div>
                            <div class="form-group">
                                <label for="product-sku">SKU</label>
                                <input type="text" id="product-sku" class="form-control" placeholder="SKU number">
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-image"></i>
                                <h3>Media</h3>
                            </div>
                            <div class="form-group">
                                <label for="product-image">Image URL *</label>
                                <input type="url" id="product-image" class="form-control"
                                    placeholder="https://example.com/product.jpg" required>
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-tag"></i>
                                <h3>Pricing</h3>
                            </div>
                            <div class="form-group">
                                <label for="product-price">Price *</label>
                                <input type="number" id="product-price" class="form-control" placeholder="0.00"
                                    step="0.01" required>
                            </div>
                            <div class="form-group">
                                <label for="product-currency">Currency *</label>
                                <select id="product-currency" class="form-control" required>
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="GBP">GBP</option>
                                    <option value="JPY">JPY</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="product-availability">Availability</label>
                                <select id="product-availability" class="form-control">
                                    <option value="InStock">In Stock</option>
                                    <option value="OutOfStock">Out of Stock</option>
                                    <option value="PreOrder">Pre-Order</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <!-- Recipe Form -->
                    <div id="recipe-form" class="schema-form" style="display: none;">
                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-info-circle"></i>
                                <h3>Recipe Information</h3>
                            </div>
                            <div class="form-group">
                                <label for="recipe-name">Recipe Name *</label>
                                <input type="text" id="recipe-name" class="form-control" placeholder="Recipe name"
                                    required>
                            </div>
                            <div class="form-group">
                                <label for="recipe-description">Description</label>
                                <textarea id="recipe-description" class="form-control" rows="3" placeholder="Recipe description"></textarea>
                            </div>
                            <div class="form-group">
                                <label for="recipe-author">Author</label>
                                <input type="text" id="recipe-author" class="form-control" placeholder="Author name">
                            </div>
                            <div class="form-group">
                                <label for="recipe-date">Date Published</label>
                                <input type="date" id="recipe-date" class="form-control">
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-utensils"></i>
                                <h3>Preparation</h3>
                            </div>
                            <div class="form-group">
                                <label for="recipe-prep-time">Prep Time (minutes)</label>
                                <input type="number" id="recipe-prep-time" class="form-control" placeholder="10">
                            </div>
                            <div class="form-group">
                                <label for="recipe-cook-time">Cook Time (minutes)</label>
                                <input type="number" id="recipe-cook-time" class="form-control" placeholder="30">
                            </div>
                            <div class="form-group">
                                <label for="recipe-total-time">Total Time (minutes)</label>
                                <input type="number" id="recipe-total-time" class="form-control" placeholder="40">
                            </div>
                            <div class="form-group">
                                <label for="recipe-yield">Yield</label>
                                <input type="text" id="recipe-yield" class="form-control" placeholder="4 servings">
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-image"></i>
                                <h3>Media</h3>
                            </div>
                            <div class="form-group">
                                <label for="recipe-image">Image URL *</label>
                                <input type="url" id="recipe-image" class="form-control"
                                    placeholder="https://example.com/recipe.jpg" required>
                            </div>
                        </div>
                    </div>

                    <!-- FAQ Form -->
                    <div id="faq-form" class="schema-form" style="display: none;">
                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-question-circle"></i>
                                <h3>FAQ Information</h3>
                            </div>
                            <div id="faq-questions">
                                <!-- FAQ items will be added here dynamically -->
                            </div>
                            <div class="form-group">
                                <button type="button" id="add-faq" class="btn btn-outline">
                                    <i class="fas fa-plus"></i> Add Question & Answer
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Video Form -->
                    <div id="video-form" class="schema-form" style="display: none;">
                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-info-circle"></i>
                                <h3>Video Information</h3>
                            </div>
                            <div class="form-group">
                                <label for="video-name">Video Title *</label>
                                <input type="text" id="video-name" class="form-control" placeholder="Video title"
                                    required>
                            </div>
                            <div class="form-group">
                                <label for="video-description">Description</label>
                                <textarea id="video-description" class="form-control" rows="3" placeholder="Video description"></textarea>
                            </div>
                            <div class="form-group">
                                <label for="video-date">Upload Date *</label>
                                <input type="date" id="video-date" class="form-control" required>
                            </div>
                            <div class="form-group">
                                <label for="video-duration">Duration (HH:MM:SS)</label>
                                <input type="text" id="video-duration" class="form-control" placeholder="00:10:30">
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-image"></i>
                                <h3>Media</h3>
                            </div>
                            <div class="form-group">
                                <label for="video-thumbnail">Thumbnail URL *</label>
                                <input type="url" id="video-thumbnail" class="form-control"
                                    placeholder="https://example.com/thumbnail.jpg" required>
                            </div>
                            <div class="form-group">
                                <label for="video-url">Video URL *</label>
                                <input type="url" id="video-url" class="form-control"
                                    placeholder="https://example.com/video.mp4" required>
                            </div>
                            <div class="form-group">
                                <label for="video-embed-url">Embed URL</label>
                                <input type="url" id="video-embed-url" class="form-control"
                                    placeholder="https://example.com/embed/video">
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title">
                                <i class="fas fa-user"></i>
                                <h3>Publisher</h3>
                            </div>
                            <div class="form-group">
                                <label for="video-publisher">Publisher Name</label>
                                <input type="text" id="video-publisher" class="form-control"
                                    placeholder="Publisher name">
                            </div>
                        </div>
                    </div>

                    <button class="btn btn-primary" id="generate-btn">Generate Code</button>
                </div>

                <div class="card output-container">
                    <div class="card-header">
                        <i class="fas fa-code"></i>
                        <h2>Schema Output</h2>
                    </div>
                    <div class="toggle-edit" id="toggle-edit">
                        <i class="fas fa-edit"></i>
                        <span>Enable Editing</span>
                    </div>
                    @verbatim
                        <pre class="code-output" id="code-output" contenteditable="false">
                            {
                                "@context": "https://schema.org",
                                "@type": "Article",
                                "headline": "Your article headline",
                                "description": "Your article description",
                                "author": {
                                    "@type": "Person",
                                    "name": "Author Name"
                                },
                                "datePublished": "2023-05-01",
                                "image": "https://example.com/image.jpg",
                                "publisher": {
                                    "@type": "Organization",
                                    "name": "Publisher Name",
                                    "logo": {
                                        "@type": "ImageObject",
                                        "url": "https://example.com/logo.jpg"
                                    }
                                }
                            }
                            </pre>
                    @endverbatim

                    <div class="action-buttons">
                        <button class="btn btn-primary" id="copy-btn"><i class="fas fa-copy"></i> Copy Code</button>
                        <button class="btn btn-success" id="validate-btn"><i class="fas fa-check-circle"></i>
                            Validate</button>
                        <button class="btn btn-warning" id="test-btn"><i class="fas fa-vial"></i> Test</button>
                        <button class="btn btn-error" id="reset-btn"><i class="fas fa-redo"></i> Reset</button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section class="features">
        <div class="container">
            <div class="section-header">
                <h2>Why Choose Our Schema Generator</h2>
                <p>Leverage the power of structured data with our Web3-inspired tool</p>
            </div>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-bolt"></i>
                    </div>
                    <h3>Lightning Fast</h3>
                    <p>Generate schema markup in seconds with our intuitive interface</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-shield-alt"></i>
                    </div>
                    <h3>Web3 Secure</h3>
                    <p>Built with Web3 principles for maximum security and privacy</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-mobile-alt"></i>
                    </div>
                    <h3>Fully Responsive</h3>
                    <p>Works perfectly on all devices from desktop to mobile</p>
                </div>
            </div>
        </div>
    </section>
@endsection
