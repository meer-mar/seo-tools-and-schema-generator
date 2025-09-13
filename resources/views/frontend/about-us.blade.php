@extends('includes.web')

{{-- @section --}}
@section('content')
<!-- About Hero Section -->
    <section class="about-hero">
        <div class="container">
            <div class="hero-content">
                <h1>About {{$webSettings->site_title}}</h1>
                <p>Empowering developers and marketers with cutting-edge schema markup tools for better search engine visibility</p>
            </div>
        </div>
    </section>

    <!-- Company Story Section -->
    <section class="company-story">
        <div class="container">
            <div class="story-content">
                <div class="story-text">
                    <h2>Our Story</h2>
                    <p>Founded in 2023, {{$webSettings->site_title}} emerged from a simple yet powerful vision: to make structured data accessible to everyone. Our team of experienced developers and SEO specialists recognized the growing importance of schema markup in today's digital landscape.</p>
                    <p>What started as a side project to solve our own schema markup challenges has evolved into a comprehensive platform trusted by thousands of developers, marketers, and businesses worldwide.</p>
                    <p>We believe that every website deserves to stand out in search results, and structured data is the key to unlocking that potential.</p>
                </div>
                <div class="story-image">
                    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Team collaboration">
                </div>
            </div>
        </div>
    </section>

    <!-- Mission & Vision Section -->
    <section class="mission-vision">
        <div class="container">
            <div class="mv-grid">
                <div class="mv-card">
                    <div class="mv-icon">
                        <i class="fas fa-bullseye"></i>
                    </div>
                    <h3>Our Mission</h3>
                    <p>To democratize structured data by providing intuitive, powerful tools that enable anyone to implement schema markup effectively and boost their search engine visibility.</p>
                </div>
                <div class="mv-card">
                    <div class="mv-icon">
                        <i class="fas fa-eye"></i>
                    </div>
                    <h3>Our Vision</h3>
                    <p>To become the world's leading platform for schema markup generation, helping millions of websites achieve better search rankings and enhanced user experiences.</p>
                </div>

            </div>
        </div>
    </section>

    {{-- <!-- Team Section -->
    <section class="team-section">
        <div class="container">
            <div class="section-header">
                <h2>Meet Our Team</h2>
                <p>The passionate individuals behind {{$webSettings->site_title}}</p>
            </div>
            <div class="team-grid">
                <div class="team-member">
                    <div class="member-image">
                        <img src="https://randomuser.me/api/portraits/men/45.jpg" alt="Alex Johnson">
                    </div>
                    <div class="member-info">
                        <h4>Alex Johnson</h4>
                        <span class="member-role">CEO & Founder</span>
                        <p>Former Google engineer with 10+ years in search technology and structured data.</p>
                        <div class="member-social">
                            <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                            <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                        </div>
                    </div>
                </div>
                <div class="team-member">
                    <div class="member-image">
                        <img src="https://randomuser.me/api/portraits/women/32.jpg" alt="Sarah Chen">
                    </div>
                    <div class="member-info">
                        <h4>Sarah Chen</h4>
                        <span class="member-role">CTO</span>
                        <p>Full-stack developer and schema markup expert with a passion for clean, efficient code.</p>
                        <div class="member-social">
                            <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                            <a href="#" aria-label="GitHub"><i class="fab fa-github"></i></a>
                        </div>
                    </div>
                </div>
                <div class="team-member">
                    <div class="member-image">
                        <img src="https://randomuser.me/api/portraits/men/28.jpg" alt="Michael Rodriguez">
                    </div>
                    <div class="member-info">
                        <h4>Michael Rodriguez</h4>
                        <span class="member-role">Head of Marketing</span>
                        <p>SEO specialist with deep expertise in technical SEO and structured data implementation.</p>
                        <div class="member-social">
                            <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                            <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section> --}}

    <!-- Stats Section -->
    <section class="stats-section">
        <div class="container">
            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-number">50K+</div>
                    <div class="stat-label">Schemas Generated</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">10K+</div>
                    <div class="stat-label">Happy Users</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">99.9%</div>
                    <div class="stat-label">Uptime</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">24/7</div>
                    <div class="stat-label">Support</div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
        <div class="container">
            <div class="cta-content">
                <h2>Ready to Get Started?</h2>
                <p>Join thousands of developers and marketers who trust {{$webSettings->site_title}} for their structured data needs.</p>
                <a href="{{route('home')}}" class="btn btn-primary">Try {{$webSettings->site_title}}</a>
            </div>
        </div>
    </section>

@endsection
