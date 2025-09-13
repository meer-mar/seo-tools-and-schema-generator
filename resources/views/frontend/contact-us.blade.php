@extends('includes.web')

{{-- @section --}}
@section('content')
    <!-- Contact Hero Section -->
    <section class="contact-hero">
        <div class="container">
            <div class="hero-content">
                <h1>{{$page->title}}</h1>
                <p>Have questions about {{ $webSettings->site_title }}? We're here to help you succeed with structured data.</p>
            </div>
        </div>
    </section>

    <!-- Contact Content -->
    <section class="contact-content">
        <div class="container">
            <div class="contact-wrapper">
                <!-- Contact Form -->
                <div class="contact-form-section">
                    <div class="form-header">
                        <h2>Send us a Message</h2>
                        <p>Fill out the form below and we'll get back to you within 24 hours.</p>
                    </div>

                    <form class="contact-form" id="contactForm">

                        <div class="form-row">
                            <div class="form-group">
                                <label for="email">Email Address *</label>
                                <input type="email" id="email" name="email" required>
                            </div>
                            <div class="form-group">
                                <label for="phone">Subject</label>
                                <input type="text" id="phone" name="phone">
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="message">Message *</label>
                            <textarea id="message" name="message" rows="6" placeholder="Tell us how we can help you..." required></textarea>
                        </div>

                        <div class="form-group checkbox-group">
                            <label class="checkbox-label">
                                <input type="checkbox" id="newsletter" name="newsletter">
                                <span class="checkmark"></span>
                                Subscribe to our newsletter for updates and tips
                            </label>
                        </div>

                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-paper-plane"></i>
                            Send Message
                        </button>
                    </form>
                </div>

                <!-- Contact Information -->
                <div class="contact-info-section">
                    <div class="contact-info">
                        <h3>Contact Information</h3>
                        <p>Reach out to us through any of these channels:</p>

                        <div class="contact-methods">
                            <div class="contact-method">
                                <div class="method-icon">
                                    <i class="fas fa-envelope"></i>
                                </div>
                                <div class="method-details">
                                    <h4>Email</h4>
                                    <p>{{$webSettings->site_email}}</p>
                                    <span>We respond within 24 hours</span>
                                </div>
                            </div>

                            <div class="contact-method">
                                <div class="method-icon">
                                    <i class="fas fa-phone"></i>
                                </div>
                                <div class="method-details">
                                    <h4>Phone</h4>
                                    <p>{{$webSettings->site_phone}}</p>
                                    <span>Mon-Fri, 9AM-6PM PST</span>
                                </div>
                            </div>

                            <div class="contact-method">
                                <div class="method-icon">
                                    <i class="fas fa-map-marker-alt"></i>
                                </div>
                                <div class="method-details">
                                    <h4>Address</h4>
                                    <p>{{$webSettings->site_address}}</p>
                                    {{-- <span>United States</span> --}}
                                </div>
                            </div>

                            {{-- <div class="contact-method">
                                <div class="method-icon">
                                    <i class="fas fa-comments"></i>
                                </div>
                                <div class="method-details">
                                    <h4>Live Chat</h4>
                                    <p>Available on our website</p>
                                    <span>Mon-Fri, 9AM-6PM PST</span>
                                </div>
                            </div> --}}
                        </div>
                    </div>

                    <!-- Office Hours -->
                    <div class="office-hours">
                        <h3>Office Hours</h3>
                        <div class="hours-list">
                            <div class="hours-item">
                                <span class="day">Monday - Friday</span>
                                <span class="time">9:00 AM - 6:00 PM PST</span>
                            </div>
                            <div class="hours-item">
                                <span class="day">Saturday</span>
                                <span class="time">10:00 AM - 2:00 PM PST</span>
                            </div>
                            <div class="hours-item">
                                <span class="day">Sunday</span>
                                <span class="time">Closed</span>
                            </div>
                        </div>
                    </div>

                    <!-- Social Links -->
                    <div class="social-section">
                        <h3>Follow Us</h3>
                        <p>Stay connected for updates and tips</p>
                        <div class="social-links-large">
                            <a href="#" class="social-link-large twitter">
                                <i class="fab fa-twitter"></i>
                                <span>Twitter</span>
                            </a>
                            <a href="#" class="social-link-large linkedin">
                                <i class="fab fa-linkedin-in"></i>
                                <span>LinkedIn</span>
                            </a>
                            <a href="#" class="social-link-large github">
                                <i class="fab fa-github"></i>
                                <span>GitHub</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- FAQ Section -->
    <section class="contact-faq">
        <div class="container">
            <div class="faq-header">
                <h2>Frequently Asked Questions</h2>
                <p>Quick answers to common questions</p>
            </div>

            <div class="faq-grid">
                <div class="faq-item">
                    <h4>How quickly do you respond to support requests?</h4>
                    <p>We aim to respond to all support requests within 24 hours during business days. Critical issues are
                        prioritized and often resolved much faster.</p>
                </div>

                <div class="faq-item">
                    <h4>Do you offer phone support?</h4>
                    <p>Yes, phone support is available during business hours (Mon-Fri, 9AM-6PM PST) for technical issues and
                        account-related questions.</p>
                </div>

                <div class="faq-item">
                    <h4>Can you help with custom schema implementations?</h4>
                    <p>Absolutely! Our team can assist with custom schema markup requirements and provide guidance on best
                        practices for your specific use case.</p>
                </div>

                <div class="faq-item">
                    <h4>Is there a knowledge base or documentation?</h4>
                    <p>Yes, we maintain comprehensive documentation and tutorials to help you get the most out of
                        {{ $webSettings->site_title }}. Visit our Help Center for more information.</p>
                </div>

                <div class="faq-item">
                    <h4>Do you offer training or consultations?</h4>
                    <p>We provide training sessions and consultations for teams looking to implement structured data at
                        scale. Contact us to discuss your needs.</p>
                </div>

                <div class="faq-item">
                    <h4>How can I report a bug or request a feature?</h4>
                    <p>You can report bugs or request features through our contact form, email, or GitHub repository. We
                        value all feedback and regularly implement user suggestions.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Map Section (Optional) -->
    <section class="map-section">
        <div class="container">
            <h2>Visit Our Office</h2>
            <div class="map-placeholder">
                <div class="map-content">
                    <i class="fas fa-map-marked-alt"></i>
                    <h3>Abbottabad Office</h3>
                    <p>{{$webSettings->site_address}}</p>
                    <p>Located in the heart of Abbottabad district, easily accessible by public transportation.</p>
                </div>
            </div>
        </div>
    </section>
@endsection
