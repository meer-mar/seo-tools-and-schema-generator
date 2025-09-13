    <!-- Footer -->
    <footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-column">
                    <h3>{{$webSettings->site_title}}</h3>
                    <p>{{$webSettings->meta_description}}</p>
                    <div class="social-links">
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                        <a href="#"><i class="fab fa-github"></i></a>
                    </div>
                </div>
                 <div class="footer-column">
                    <h3>Resources</h3>
                    <ul>
                        <li><a href="{{ route('home') }}">Home</a></li>
                        <li><a href="{{ route('bloglist') }}">Blog</a></li>
                        <li><a href="{{ route('features') }}">Features</a></li>

                    </ul>
                </div>
                <div class="footer-column">
                    <h3>Product</h3>
                    <ul>
                        <li><a href="{{ route('schemagenerator') }}">schema Generator</a></li>
                        <li><a href="{{ route('robotsvalidator') }}">Robots.txt Validator</a></li>
                        <li><a href="{{ route('robotsgenerator') }}">Robots.txt Generator</a></li>
                        <li><a href="{{ route('sitemapgenerator') }}">Sitemap Generator</a></li>
                        <li><a href="{{ route('metagenerator') }}">Meta Tag Generator</a></li>

                    </ul>
                </div>

                <div class="footer-column">
                    <h3>Company</h3>
                    <ul>
                        <li><a href="{{ route('about-us') }}">About Us</a></li>
                        <li><a href="{{ route('contact') }}">Contact us</a></li>
                        <li><a href="{{ route('privacy-policy') }}">Privacy Policy</a></li>
                        <li><a href="{{ route('terms-and-conditions') }}">Terms of Service</a></li>
                        <li><a href="{{ route('disclaimer') }}">Disclaimer</a></li>

                    </ul>
                </div>
            </div>
            <div class="copyright">
                <p>{{$webSettings->theme_footer}}</p>
            </div>
        </div>
    </footer>
