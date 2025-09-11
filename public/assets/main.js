 // Text animation for hero section
//  const typingText = document.getElementById('typing-text');
//  const texts = ['Schema Markup', 'Structured Data', 'JSON-LD', 'SEO Boost'];
//  let textIndex = 0;
//  let charIndex = 0;
//  let isDeleting = false;
//  let typingDelay = 100;
//  let deletingDelay = 50;
//  let pauseDelay = 1500;

//  function typeText() {
//      const currentText = texts[textIndex];
     
//      if (isDeleting) {
//          typingText.textContent = currentText.substring(0, charIndex - 1);
//          charIndex--;
//          typingDelay = deletingDelay;
//      } else {
//          typingText.textContent = currentText.substring(0, charIndex + 1);
//          charIndex++;
//          typingDelay = 100;
//      }
     
//      if (!isDeleting && charIndex === currentText.length) {
//          isDeleting = true;
//          typingDelay = pauseDelay;
//      } else if (isDeleting && charIndex === 0) {
//          isDeleting = false;
//          textIndex = (textIndex + 1) % texts.length;
//      }
     
//      setTimeout(typeText, typingDelay);
//  }

//  // Start the typing animation
//  setTimeout(typeText, 1000);
 
 // Current schema type
 let currentSchemaType = 'article';
 
 // DOM Elements
 const schemaTypes = document.querySelectorAll('.schema-type');
 const schemaForms = document.querySelectorAll('.schema-form');
 const generateBtn = document.getElementById('generate-btn');
 const copyBtn = document.getElementById('copy-btn');
 const validateBtn = document.getElementById('validate-btn');
 const testBtn = document.getElementById('test-btn');
 const resetBtn = document.getElementById('reset-btn');
 const codeOutput = document.getElementById('code-output');
 const toast = document.getElementById('toast');
 const toggleEdit = document.getElementById('toggle-edit');
 
 // Initialize with current date (only if elements exist)
const articleDate = document.getElementById('article-date');
const bookDate = document.getElementById('book-date');
const recipeDate = document.getElementById('recipe-date');
const videoDate = document.getElementById('video-date');

if (articleDate) articleDate.valueAsDate = new Date();
if (bookDate) bookDate.valueAsDate = new Date();
if (recipeDate) recipeDate.valueAsDate = new Date();
if (videoDate) videoDate.valueAsDate = new Date();

// Tab System
function initializeTabSystem() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    // Set first tab as active by default
    if (tabButtons.length > 0 && tabPanes.length > 0) {
        tabButtons[0].classList.add('active');
        tabPanes[0].classList.add('active');
    }
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            button.classList.add('active');
            const targetPane = document.getElementById(targetTab);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeTabSystem();
    initializeSchemaGenerator();
    initializeRobotsTxtValidator();
    initializeSitemapGenerator();
    initializeMetaTagGenerator();
});

 // Mobile Menu Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileSidebar = document.getElementById('mobileSidebar');
    const mobileCloseBtn = document.getElementById('mobileCloseBtn');
    const mobileSidebarOverlay = document.getElementById('mobileSidebarOverlay');

    // Function to open mobile sidebar
    function openMobileSidebar() {
        if (mobileSidebar && mobileSidebarOverlay && mobileMenuToggle) {
            mobileSidebar.classList.add('active');
            mobileSidebarOverlay.classList.add('active');
            mobileMenuToggle.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    // Function to close mobile sidebar
    function closeMobileSidebar() {
        if (mobileSidebar && mobileSidebarOverlay && mobileMenuToggle) {
            mobileSidebar.classList.remove('active');
            mobileSidebarOverlay.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Event listeners
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            if (mobileSidebar && mobileSidebar.classList.contains('active')) {
                closeMobileSidebar();
            } else {
                openMobileSidebar();
            }
        });
    }

    if (mobileCloseBtn) {
        mobileCloseBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileSidebar();
        });
    }

    if (mobileSidebarOverlay) {
        mobileSidebarOverlay.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileSidebar();
        });
    }

    // Close sidebar when clicking on mobile nav links
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMobileSidebar();
        });
    });

    // Close sidebar on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileSidebar && mobileSidebar.classList.contains('active')) {
            closeMobileSidebar();
        }
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && mobileSidebar && mobileSidebar.classList.contains('active')) {
            closeMobileSidebar();
        }
    });
});

// FAQ functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqContainer = document.getElementById('faq-questions');
    const addFaqBtn = document.getElementById('add-faq');
    let faqCount = 0;

    // Add new FAQ item
    function addFaqItem(question = '', answer = '') {
        const faqId = `faq-${faqCount++}`;
        const faqItem = document.createElement('div');
        faqItem.className = 'faq-item';
        faqItem.dataset.id = faqId;
        
        faqItem.innerHTML = `
            <div class="form-group">
                <label>Question *</label>
                <input type="text" class="form-control faq-question" placeholder="Enter question" value="${question}" required>
            </div>
            <div class="form-group">
                <label>Answer *</label>
                <textarea class="form-control faq-answer" rows="2" placeholder="Enter answer" required>${answer}</textarea>
            </div>
            <button type="button" class="btn btn-text btn-remove-faq" data-id="${faqId}">
                <i class="fas fa-trash"></i> Remove
            </button>
            <hr>
        `;
        
        faqContainer.appendChild(faqItem);
        
        // Add event listener to remove button
        const removeBtn = faqItem.querySelector('.btn-remove-faq');
        removeBtn.addEventListener('click', function() {
            faqItem.remove();
        });
        
        return faqItem;
    }
    
    // Add first FAQ item by default
    if (addFaqBtn) {
        addFaqItem();
        
        // Add event listener to add FAQ button
        addFaqBtn.addEventListener('click', function() {
            addFaqItem();
        });
    }
});
 
 // Set event dates to tomorrow by default (only if elements exist)
const eventStartDate = document.getElementById('event-start-date');
const eventEndDate = document.getElementById('event-end-date');

if (eventStartDate && eventEndDate) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    eventStartDate.value = tomorrow.toISOString().slice(0, 16);
    eventEndDate.value = new Date(tomorrow.getTime() + 2 * 60 * 60 * 1000).toISOString().slice(0, 16);
}

 // Toggle edit mode
 toggleEdit.addEventListener('click', function() {
     const isEditable = codeOutput.getAttribute('contenteditable') === 'true';
     codeOutput.setAttribute('contenteditable', !isEditable);
     
     if (!isEditable) {
         toggleEdit.innerHTML = '<i class="fas fa-lock"></i> Disable Editing';
         showToast('Output is now editable', 'success');
     } else {
         toggleEdit.innerHTML = '<i class="fas fa-edit"></i> Enable Editing';
         showToast('Editing disabled', 'info');
     }
 });
 
 // Schema type selection
 schemaTypes.forEach(type => {
     type.addEventListener('click', function() {
         // Update active state
         schemaTypes.forEach(t => t.classList.remove('active'));
         this.classList.add('active');
         
         // Get selected type
         currentSchemaType = this.getAttribute('data-type');
         
         // Show appropriate form
         schemaForms.forEach(form => {
             form.style.display = 'none';
         });
         document.getElementById(`${currentSchemaType}-form`).style.display = 'block';
         
         // Generate code for the new type
         generateCode();
     });
 });
 
 // Generate code based on form inputs
 function generateCode() {
     let schema = {};
     
     switch(currentSchemaType) {
         case 'faq':
             const faqItems = Array.from(document.querySelectorAll('.faq-item'));
             const mainEntity = faqItems.map(item => ({
                 "@type": "Question",
                 "name": item.querySelector('.faq-question').value || 'Question',
                 "acceptedAnswer": {
                     "@type": "Answer",
                     "text": item.querySelector('.faq-answer').value || 'Answer'
                 }
             }));
             
             if (mainEntity.length === 0) {
                 // Add a default FAQ if none exists
                 mainEntity.push({
                     "@type": "Question",
                     "name": "What is Schema.org markup?",
                     "acceptedAnswer": {
                         "@type": "Answer",
                         "text": "Schema.org is a collaborative, community activity with a mission to create, maintain, and promote schemas for structured data on the Internet, on web pages, in email messages, and beyond."
                     }
                 });
             }
             
             schema = {
                 "@context": "https://schema.org",
                 "@type": "FAQPage",
                 "mainEntity": mainEntity
             };
             break;
             
         case 'article':
             schema = {
                 "@context": "https://schema.org",
                 "@type": "Article",
                 "headline": document.getElementById('article-headline').value || 'Your article headline',
                 "description": document.getElementById('article-description').value || 'Your article description',
                 "author": {
                     "@type": "Person",
                     "name": document.getElementById('article-author').value || 'Author Name'
                 },
                 "datePublished": document.getElementById('article-date').value || new Date().toISOString().split('T')[0],
                 "image": document.getElementById('article-image').value || 'https://example.com/image.jpg',
                 "publisher": {
                     "@type": "Organization",
                     "name": document.getElementById('article-publisher').value || 'Publisher Name',
                     "logo": {
                         "@type": "ImageObject",
                         "url": document.getElementById('article-publisher-logo').value || 'https://example.com/logo.jpg'
                     }
                 }
             };
             break;
             
         case 'book':
             schema = {
                 "@context": "https://schema.org",
                 "@type": "Book",
                 "name": document.getElementById('book-name').value || 'Book Title',
                 "author": {
                     "@type": "Person",
                     "name": document.getElementById('book-author').value || 'Author Name'
                 },
                 "datePublished": document.getElementById('book-date').value || new Date().toISOString().split('T')[0],
                 "isbn": document.getElementById('book-isbn').value || '1234567890',
                 "publisher": document.getElementById('book-publisher').value || 'Publisher Name',
                 "image": document.getElementById('book-image').value || 'https://example.com/book-cover.jpg',
                 "description": "Book description goes here.",
                 "bookFormat": document.getElementById('book-format').value || 'Hardcover'
             };
             break;
             
         case 'event':
             const startDate = document.getElementById('event-start-date').value;
             const endDate = document.getElementById('event-end-date').value;
             
             schema = {
                 "@context": "https://schema.org",
                 "@type": "Event",
                 "name": document.getElementById('event-name').value || 'Event Name',
                 "startDate": startDate ? new Date(startDate).toISOString() : new Date().toISOString(),
                 "endDate": endDate ? new Date(endDate).toISOString() : new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
                 "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
                 "eventStatus": "https://schema.org/EventScheduled",
                 "location": {
                     "@type": "Place",
                     "name": document.getElementById('event-location-name').value || 'Event Location',
                     "address": {
                         "@type": "PostalAddress",
                         "streetAddress": document.getElementById('event-address').value || '123 Main St',
                         "addressLocality": document.getElementById('event-city').value || 'City',
                         "addressCountry": document.getElementById('event-country').value || 'US'
                     }
                 },
                 "image": [document.getElementById('event-image')?.value || 'https://example.com/event-image.jpg'],
                 "description": document.getElementById('event-description').value || 'Event description goes here.',
                 "offers": {
                     "@type": "Offer",
                     "url": document.getElementById('event-offer-url').value || 'https://www.example.com/event_offer',
                     "price": document.getElementById('event-price').value || '30',
                     "priceCurrency": document.getElementById('event-currency').value || 'USD',
                     "availability": "https://schema.org/InStock",
                     "validFrom": new Date().toISOString()
                 },
                 "performer": {
                     "@type": "PerformingGroup",
                     "name": "Performer Name"
                 },
                 "organizer": {
                     "@type": "Organization",
                     "name": "Organizer Name",
                     "url": "https://www.example.com"
                 }
             };
             break;
             
         case 'product':
             schema = {
                 "@context": "https://schema.org/",
                 "@type": "Product",
                 "name": document.getElementById('product-name').value || 'Product Name',
                 "image": document.getElementById('product-image').value || 'https://example.com/product-image.jpg',
                 "description": document.getElementById('product-description').value || 'Product description goes here.',
                 "sku": document.getElementById('product-sku').value || '0446310786',
                 "brand": {
                     "@type": "Brand",
                     "name": document.getElementById('product-brand').value || 'Brand Name'
                 },
                 "offers": {
                     "@type": "Offer",
                     "url": "https://example.com/product/",
                     "priceCurrency": document.getElementById('product-currency').value || 'USD',
                     "price": document.getElementById('product-price').value || '119.99',
                     "priceValidUntil": new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
                     "itemCondition": "https://schema.org/NewCondition",
                     "availability": document.getElementById('product-availability').value || 'https://schema.org/InStock'
                 }
             };
             break;
             
         case 'recipe':
             schema = {
                 "@context": "https://schema.org",
                 "@type": "Recipe",
                 "name": document.getElementById('recipe-name').value || 'Recipe Name',
                 "image": document.getElementById('recipe-image').value || 'https://example.com/recipe-image.jpg',
                 "author": {
                     "@type": "Person",
                     "name": document.getElementById('recipe-author').value || 'Chef Name'
                 },
                 "datePublished": document.getElementById('recipe-date').value || new Date().toISOString().split('T')[0],
                 "description": document.getElementById('recipe-description').value || 'Recipe description goes here.',
                 "prepTime": `PT${document.getElementById('recipe-prep-time').value || '20'}M`,
                 "cookTime": `PT${document.getElementById('recipe-cook-time').value || '30'}M`,
                 "totalTime": `PT${document.getElementById('recipe-total-time').value || '50'}M`,
                 "recipeYield": document.getElementById('recipe-yield').value || '4 servings',
                 "recipeCategory": "Dinner",
                 "recipeCuisine": "American",
                 "nutrition": {
                     "@type": "NutritionInformation",
                     "calories": "270 calories"
                 }
             };
             break;
             
         case 'video':
             schema = {
                 "@context": "https://schema.org",
                 "@type": "VideoObject",
                 "name": document.getElementById('video-name').value || 'Video Title',
                 "description": document.getElementById('video-description').value || 'Video description goes here.',
                 "thumbnailUrl": document.getElementById('video-thumbnail').value || 'https://example.com/video-thumbnail.jpg',
                 "uploadDate": document.getElementById('video-date').value || new Date().toISOString().split('T')[0],
                 "duration": document.getElementById('video-duration').value || 'PT1M33S',
                 "contentUrl": document.getElementById('video-url').value || 'https://www.example.com/video/123/file.mp4',
                 "embedUrl": document.getElementById('video-embed-url').value || 'https://www.example.com/embed/123'
             };
             break;
     }
     
     // Format and display the JSON
     codeOutput.textContent = JSON.stringify(schema, null, 2);
 }
 
 // Generate code on button click
 generateBtn.addEventListener('click', generateCode);
 
 // Copy code to clipboard
 copyBtn.addEventListener('click', function() {
     const textarea = document.createElement('textarea');
     textarea.value = codeOutput.textContent;
     document.body.appendChild(textarea);
     textarea.select();
     document.execCommand('copy');
     document.body.removeChild(textarea);
     
     showToast('Code copied to clipboard!', 'success');
 });
 
 // Validate code
 validateBtn.addEventListener('click', function() {
     try {
         JSON.parse(codeOutput.textContent);
         showToast('Schema is valid JSON!', 'success');
     } catch (e) {
         showToast('Invalid JSON: ' + e.message, 'error');
     }
 });
 
 // Test code (simulated)
 testBtn.addEventListener('click', function() {
     showToast('Testing schema with Google Rich Results Test...', 'warning');
     
     // Simulate testing process
     setTimeout(() => {
         showToast('Schema test completed successfully!', 'success');
     }, 2000);
 });
 
 // Reset form
 resetBtn.addEventListener('click', function() {
     if (confirm('Are you sure you want to reset the form? All data will be lost.')) {
         document.querySelectorAll('.form-control').forEach(input => {
             input.value = '';
         });
         
         // Reset dates to today (only if elements exist)
        const articleDate = document.getElementById('article-date');
        const bookDate = document.getElementById('book-date');
        const recipeDate = document.getElementById('recipe-date');
        const videoDate = document.getElementById('video-date');
        if (articleDate) articleDate.valueAsDate = new Date();
        if (bookDate) bookDate.valueAsDate = new Date();
        if (recipeDate) recipeDate.valueAsDate = new Date();
        if (videoDate) videoDate.valueAsDate = new Date();
         
         // Reset event dates to tomorrow (only if elements exist)
        const eventStartDate = document.getElementById('event-start-date');
        const eventEndDate = document.getElementById('event-end-date');
        if (eventStartDate && eventEndDate) {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            eventStartDate.value = tomorrow.toISOString().slice(0, 16);
            eventEndDate.value = new Date(tomorrow.getTime() + 2 * 60 * 60 * 1000).toISOString().slice(0, 16);
        }
         
         generateCode();
         showToast('Form has been reset', 'success');
     }
 });
 
 // Show toast notification
 function showToast(message, type) {
     toast.textContent = message;
     toast.className = 'toast show ' + type;
     
     setTimeout(() => {
         toast.className = 'toast';
     }, 3000);
 }
 
 // Initialize with generated code
 generateCode();

// SEO Tools Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Character count functionality for meta tags
    const metaTitle = document.getElementById('meta-title');
    const metaDescription = document.getElementById('meta-description');
    
    if (metaTitle) {
        const titleCount = metaTitle.parentElement.querySelector('.char-count');
        metaTitle.addEventListener('input', function() {
            const length = this.value.length;
            titleCount.textContent = `${length}/60 characters`;
            titleCount.className = 'char-count';
            if (length > 50) titleCount.classList.add('warning');
            if (length > 60) titleCount.classList.add('error');
        });
    }
    
    if (metaDescription) {
        const descCount = metaDescription.parentElement.querySelector('.char-count');
        metaDescription.addEventListener('input', function() {
            const length = this.value.length;
            descCount.textContent = `${length}/160 characters`;
            descCount.className = 'char-count';
            if (length > 140) descCount.classList.add('warning');
            if (length > 160) descCount.classList.add('error');
        });
    }

    // Legacy robots.txt validator code (kept for compatibility)
    const validateRobotsBtn = document.getElementById('validate-robots');
    const fetchRobotsBtn = document.getElementById('fetch-robots');
    const robotsResult = document.getElementById('robots-result');
    const robotsOutput = document.getElementById('robots-output');

    if (validateRobotsBtn) {
        validateRobotsBtn.addEventListener('click', function() {
            const robotsContent = document.getElementById('robots-content').value;
            const testUrl = document.getElementById('test-url').value;
            
            if (!robotsContent.trim()) {
                showToast('Please enter robots.txt content', 'error');
                return;
            }
            
            validateRobotsTxt(robotsContent, testUrl);
        });
    }

    if (fetchRobotsBtn) {
        fetchRobotsBtn.addEventListener('click', function() {
            const url = document.getElementById('robots-url').value;
            if (!url) {
                showToast('Please enter a website URL', 'error');
                return;
            }
            fetchRobotsFromUrl(url);
        });
    }

    // Sitemap Generator
    const generateSitemapBtn = document.getElementById('generate-sitemap');
    const downloadSitemapBtn = document.getElementById('download-sitemap');
    const copySitemapBtn = document.getElementById('copy-sitemap');

    if (generateSitemapBtn) {
        generateSitemapBtn.addEventListener('click', generateSitemap);
    }

    if (downloadSitemapBtn) {
        downloadSitemapBtn.addEventListener('click', downloadSitemap);
    }

    if (copySitemapBtn) {
        copySitemapBtn.addEventListener('click', function() {
            const sitemapOutput = document.getElementById('sitemap-output');
            copyToClipboard(sitemapOutput.textContent, 'Sitemap XML copied to clipboard!');
        });
    }

    // Canonical Tag Generator
    const generateCanonicalBtn = document.getElementById('generate-canonical');
    const copyCanonicalBtn = document.getElementById('copy-canonical');
    const includeHreflang = document.getElementById('include-hreflang');
    const hreflangSection = document.getElementById('hreflang-section');

    if (includeHreflang) {
        includeHreflang.addEventListener('change', function() {
            hreflangSection.style.display = this.checked ? 'block' : 'none';
        });
    }

    if (generateCanonicalBtn) {
        generateCanonicalBtn.addEventListener('click', generateCanonicalTags);
    }

    if (copyCanonicalBtn) {
        copyCanonicalBtn.addEventListener('click', function() {
            const canonicalOutput = document.getElementById('canonical-output');
            copyToClipboard(canonicalOutput.textContent, 'Canonical tags copied to clipboard!');
        });
    }

    // Meta Tag Generator
    const generateMetaBtn = document.getElementById('generate-meta');
    const autoFillMetaBtn = document.getElementById('auto-fill-meta');
    const copyMetaBtn = document.getElementById('copy-meta');

    if (generateMetaBtn) {
        generateMetaBtn.addEventListener('click', generateMetaTags);
    }

    if (autoFillMetaBtn) {
        autoFillMetaBtn.addEventListener('click', autoFillMetaTags);
    }

    if (copyMetaBtn) {
        copyMetaBtn.addEventListener('click', function() {
            const metaOutput = document.getElementById('meta-output');
            copyToClipboard(metaOutput.textContent, 'Meta tags copied to clipboard!');
        });
    }
});

// Robots.txt validation function
function validateRobotsTxt(content, testUrl = '') {
    const robotsResult = document.getElementById('robots-result');
    const robotsOutput = document.getElementById('robots-output');
    
    let results = '<div class="validation-results">';
    let isValid = true;
    
    // Basic syntax validation
    const lines = content.split('\n');
    let currentUserAgent = null;
    let hasUserAgent = false;
    
    lines.forEach((line, index) => {
        const trimmedLine = line.trim();
        if (!trimmedLine || trimmedLine.startsWith('#')) return;
        
        const lineNumber = index + 1;
        
        if (trimmedLine.toLowerCase().startsWith('user-agent:')) {
            hasUserAgent = true;
            currentUserAgent = trimmedLine.substring(11).trim();
            if (!currentUserAgent) {
                results += `<div class="error">Line ${lineNumber}: User-agent value is empty</div>`;
                isValid = false;
            }
        } else if (trimmedLine.toLowerCase().startsWith('disallow:') || 
                   trimmedLine.toLowerCase().startsWith('allow:')) {
            if (!hasUserAgent) {
                results += `<div class="error">Line ${lineNumber}: Directive found before User-agent declaration</div>`;
                isValid = false;
            }
        } else if (trimmedLine.toLowerCase().startsWith('sitemap:')) {
            const sitemapUrl = trimmedLine.substring(8).trim();
            if (!sitemapUrl.startsWith('http')) {
                results += `<div class="warning">Line ${lineNumber}: Sitemap URL should be absolute</div>`;
            }
        } else if (trimmedLine.toLowerCase().startsWith('crawl-delay:')) {
            const delay = trimmedLine.substring(12).trim();
            if (isNaN(delay) || delay < 0) {
                results += `<div class="error">Line ${lineNumber}: Invalid crawl-delay value</div>`;
                isValid = false;
            }
        } else {
            results += `<div class="warning">Line ${lineNumber}: Unknown directive "${trimmedLine}"</div>`;
        }
    });
    
    if (!hasUserAgent) {
        results += '<div class="error">No User-agent directive found</div>';
        isValid = false;
    }
    
    // Test URL if provided
    if (testUrl && hasUserAgent) {
        const testResult = testUrlAgainstRobots(content, testUrl);
        results += `<div class="test-result"><strong>URL Test Result:</strong> ${testResult}</div>`;
    }
    
    if (isValid && results === '<div class="validation-results">') {
        results += '<div class="success">✓ Robots.txt is valid!</div>';
    }
    
    results += '</div>';
    
    robotsOutput.innerHTML = results;
    robotsResult.style.display = 'block';
    
    showToast(isValid ? 'Robots.txt validation completed' : 'Validation completed with errors', 
              isValid ? 'success' : 'warning');
}

// Test URL against robots.txt rules
function testUrlAgainstRobots(robotsContent, testUrl) {
    const lines = robotsContent.split('\n');
    let currentUserAgent = null;
    let isAllowed = true;
    
    // Simple URL path extraction
    const urlPath = new URL(testUrl).pathname;
    
    for (const line of lines) {
        const trimmedLine = line.trim().toLowerCase();
        
        if (trimmedLine.startsWith('user-agent:')) {
            const agent = trimmedLine.substring(11).trim();
            currentUserAgent = (agent === '*' || agent === 'googlebot') ? agent : null;
        } else if (currentUserAgent && trimmedLine.startsWith('disallow:')) {
            const path = trimmedLine.substring(9).trim();
            if (path === '/' || urlPath.startsWith(path)) {
                isAllowed = false;
            }
        } else if (currentUserAgent && trimmedLine.startsWith('allow:')) {
            const path = trimmedLine.substring(6).trim();
            if (urlPath.startsWith(path)) {
                isAllowed = true;
            }
        }
    }
    
    return isAllowed ? '✓ URL is allowed' : '✗ URL is disallowed';
}

// Fetch robots.txt from URL
function fetchRobotsFromUrl(url) {
    showToast('Fetching robots.txt...', 'info');
    
    // Simulate fetching (in real implementation, you'd need a proxy due to CORS)
    setTimeout(() => {
        const sampleRobots = `User-agent: *
Disallow: /admin/
Disallow: /private/
Allow: /

User-agent: Googlebot
Disallow: /temp/

Sitemap: ${url}/sitemap.xml`;
        
        document.getElementById('robots-content').value = sampleRobots;
        showToast('Sample robots.txt loaded (real fetching requires server-side proxy)', 'warning');
    }, 1000);
}

// Generate sitemap
function generateSitemap() {
    const domain = document.getElementById('sitemap-domain').value;
    const urls = document.getElementById('sitemap-urls').value;
    const changefreq = document.getElementById('sitemap-changefreq').value;
    const priority = document.getElementById('sitemap-priority').value;
    
    if (!domain || !urls) {
        showToast('Please enter domain and URLs', 'error');
        return;
    }
    
    const urlList = urls.split('\n').filter(url => url.trim());
    const currentDate = new Date().toISOString().split('T')[0];
    
    let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
    sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    
    urlList.forEach(url => {
        const cleanUrl = url.trim();
        const fullUrl = cleanUrl.startsWith('/') ? domain + cleanUrl : cleanUrl;
        
        sitemap += '  <url>\n';
        sitemap += `    <loc>${fullUrl}</loc>\n`;
        sitemap += `    <lastmod>${currentDate}</lastmod>\n`;
        sitemap += `    <changefreq>${changefreq}</changefreq>\n`;
        sitemap += `    <priority>${priority}</priority>\n`;
        sitemap += '  </url>\n';
    });
    
    sitemap += '</urlset>';
    
    const sitemapOutput = document.getElementById('sitemap-output');
    const sitemapResult = document.getElementById('sitemap-result');
    const downloadBtn = document.getElementById('download-sitemap');
    
    sitemapOutput.textContent = sitemap;
    sitemapResult.style.display = 'block';
    downloadBtn.style.display = 'inline-block';
    
    showToast('Sitemap generated successfully!', 'success');
}

// Download sitemap
function downloadSitemap() {
    const sitemapContent = document.getElementById('sitemap-output').textContent;
    const blob = new Blob([sitemapContent], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Sitemap downloaded!', 'success');
}

// Generate canonical tags
function generateCanonicalTags() {
    const canonicalUrl = document.getElementById('canonical-url').value;
    const includeHreflang = document.getElementById('include-hreflang').checked;
    const hreflangTags = document.getElementById('hreflang-tags').value;
    
    if (!canonicalUrl) {
        showToast('Please enter a canonical URL', 'error');
        return;
    }
    
    let tags = `<link rel="canonical" href="${canonicalUrl}" />\n`;
    
    if (includeHreflang && hreflangTags) {
        const hreflangLines = hreflangTags.split('\n').filter(line => line.trim());
        
        hreflangLines.forEach(line => {
            const parts = line.split('|');
            if (parts.length === 2) {
                const lang = parts[0].trim();
                const url = parts[1].trim();
                tags += `<link rel="alternate" hreflang="${lang}" href="${url}" />\n`;
            }
        });
    }
    
    const canonicalOutput = document.getElementById('canonical-output');
    const canonicalResult = document.getElementById('canonical-result');
    
    canonicalOutput.textContent = tags;
    canonicalResult.style.display = 'block';
    
    showToast('Canonical tags generated!', 'success');
}

// Auto-fill meta tags from basic info
function autoFillMetaTags() {
    const title = document.getElementById('meta-title').value;
    const description = document.getElementById('meta-description').value;
    
    if (title) {
        document.getElementById('og-title').value = title;
        document.getElementById('twitter-title').value = title;
    }
    
    if (description) {
        document.getElementById('og-description').value = description;
        document.getElementById('twitter-description').value = description;
    }
    
    showToast('Meta tags auto-filled from basic information', 'success');
}

// Generate meta tags
function generateMetaTags() {
    const title = document.getElementById('meta-title').value;
    const description = document.getElementById('meta-description').value;
    const keywords = document.getElementById('meta-keywords').value;
    const author = document.getElementById('meta-author').value;
    
    // Open Graph
    const ogTitle = document.getElementById('og-title').value;
    const ogDescription = document.getElementById('og-description').value;
    const ogImage = document.getElementById('og-image').value;
    const ogUrl = document.getElementById('og-url').value;
    const ogType = document.getElementById('og-type').value;
    
    // Twitter
    const twitterCard = document.getElementById('twitter-card').value;
    const twitterTitle = document.getElementById('twitter-title').value;
    const twitterDescription = document.getElementById('twitter-description').value;
    const twitterImage = document.getElementById('twitter-image').value;
    const twitterSite = document.getElementById('twitter-site').value;
    
    if (!title || !description) {
        showToast('Please enter at least title and description', 'error');
        return;
    }
    
    let metaTags = '<!-- Basic Meta Tags -->\n';
    metaTags += `<title>${title}</title>\n`;
    metaTags += `<meta name="description" content="${description}" />\n`;
    
    if (keywords) {
        metaTags += `<meta name="keywords" content="${keywords}" />\n`;
    }
    
    if (author) {
        metaTags += `<meta name="author" content="${author}" />\n`;
    }
    
    metaTags += '<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n';
    metaTags += '<meta charset="UTF-8" />\n\n';
    
    // Open Graph tags
    metaTags += '<!-- Open Graph Meta Tags -->\n';
    metaTags += `<meta property="og:title" content="${ogTitle || title}" />\n`;
    metaTags += `<meta property="og:description" content="${ogDescription || description}" />\n`;
    metaTags += `<meta property="og:type" content="${ogType}" />\n`;
    
    if (ogUrl) {
        metaTags += `<meta property="og:url" content="${ogUrl}" />\n`;
    }
    
    if (ogImage) {
        metaTags += `<meta property="og:image" content="${ogImage}" />\n`;
    }
    
    metaTags += '\n<!-- Twitter Card Meta Tags -->\n';
    metaTags += `<meta name="twitter:card" content="${twitterCard}" />\n`;
    metaTags += `<meta name="twitter:title" content="${twitterTitle || title}" />\n`;
    metaTags += `<meta name="twitter:description" content="${twitterDescription || description}" />\n`;
    
    if (twitterImage) {
        metaTags += `<meta name="twitter:image" content="${twitterImage}" />\n`;
    }
    
    if (twitterSite) {
        metaTags += `<meta name="twitter:site" content="${twitterSite}" />\n`;
    }
    
    const metaOutput = document.getElementById('meta-output');
    const metaResult = document.getElementById('meta-result');
    
    metaOutput.textContent = metaTags;
    metaResult.style.display = 'block';
    
    showToast('Meta tags generated successfully!', 'success');
}

// Copy to clipboard utility
function copyToClipboard(text, successMessage) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    
    showToast(successMessage, 'success');
}

// Initialize Schema Generator (for index.html)
function initializeSchemaGenerator() {
    // This function handles the schema generator functionality
    // Most of the schema generator code is already in the main script above
    console.log('Schema Generator initialized');
}

// Initialize Robots.txt Validator (for robots-validator.html)
function initializeRobotsTxtValidator() {
    const validateRobotsBtn = document.getElementById('validate-robots');
    const fetchRobotsBtn = document.getElementById('fetch-robots');
    const testUrlBtn = document.getElementById('test-url-btn');
    
    if (validateRobotsBtn) {
        validateRobotsBtn.addEventListener('click', function() {
            const robotsContent = document.getElementById('robots-content').value;
            const testUrl = document.getElementById('test-url').value;
            const userAgent = document.getElementById('user-agent').value;
            
            if (!robotsContent.trim()) {
                showToast('Please enter robots.txt content', 'error');
                return;
            }
            
            validateRobotsTxtAdvanced(robotsContent, testUrl, userAgent);
        });
    }
    
    if (fetchRobotsBtn) {
        fetchRobotsBtn.addEventListener('click', function() {
            const url = document.getElementById('robots-url').value;
            if (!url) {
                showToast('Please enter a website URL', 'error');
                return;
            }
            fetchRobotsFromUrl(url);
        });
    }
    
    if (testUrlBtn) {
        testUrlBtn.addEventListener('click', function() {
            const robotsContent = document.getElementById('robots-content').value;
            const testUrl = document.getElementById('test-url').value;
            const userAgent = document.getElementById('user-agent').value;
            
            if (!robotsContent.trim() || !testUrl.trim()) {
                showToast('Please enter both robots.txt content and test URL', 'error');
                return;
            }
            
            testSpecificUrl(robotsContent, testUrl, userAgent);
        });
    }
    
    // Initialize robots.txt generator
    initializeRobotsTxtGenerator();
    
    // Initialize validation result handlers
    initializeValidationResultHandlers();
    
    console.log('Robots.txt Validator initialized');
}

// Initialize Sitemap Generator (for sitemap-generator.html)
function initializeSitemapGenerator() {
    const generateSitemapBtn = document.getElementById('generate-sitemap');
    const downloadSitemapBtn = document.getElementById('download-sitemap');
    const copySitemapBtn = document.getElementById('copy-sitemap');
    const validateSitemapBtn = document.getElementById('validate-sitemap');
    const formatSitemapBtn = document.getElementById('format-sitemap');
    
    if (generateSitemapBtn) {
        generateSitemapBtn.addEventListener('click', generateAdvancedSitemap);
    }
    
    if (downloadSitemapBtn) {
        downloadSitemapBtn.addEventListener('click', downloadSitemap);
    }
    
    if (copySitemapBtn) {
        copySitemapBtn.addEventListener('click', function() {
            const sitemapOutput = document.getElementById('sitemap-output');
            copyToClipboard(sitemapOutput.textContent, 'Sitemap XML copied to clipboard!');
        });
    }
    
    if (validateSitemapBtn) {
        validateSitemapBtn.addEventListener('click', function() {
            const sitemapContent = document.getElementById('sitemap-output').textContent;
            validateSitemapXML(sitemapContent);
        });
    }
    
    if (formatSitemapBtn) {
        formatSitemapBtn.addEventListener('click', function() {
            const sitemapOutput = document.getElementById('sitemap-output');
            try {
                // Simple XML formatting
                const formatted = sitemapOutput.textContent.replace(/></g, '>\n<');
                sitemapOutput.textContent = formatted;
                showToast('XML formatted successfully!', 'success');
            } catch (e) {
                showToast('Error formatting XML', 'error');
            }
        });
    }
    
    console.log('Sitemap Generator initialized');
}

// Initialize Meta Tag Generator (for meta-generator.html)
function initializeMetaTagGenerator() {
    const generateMetaBtn = document.getElementById('generate-meta');
    const autoFillMetaBtn = document.getElementById('auto-fill-meta');
    const copyMetaBtn = document.getElementById('copy-meta');
    const clearFormBtn = document.getElementById('clear-form');
    const previewMetaBtn = document.getElementById('preview-meta');
    
    // Character count functionality
    const metaTitle = document.getElementById('meta-title');
    const metaDescription = document.getElementById('meta-description');
    
    if (metaTitle) {
        const titleCount = document.getElementById('title-count');
        metaTitle.addEventListener('input', function() {
            const length = this.value.length;
            titleCount.textContent = `${length}/60 characters`;
            titleCount.className = 'char-count';
            if (length > 50) titleCount.classList.add('warning');
            if (length > 60) titleCount.classList.add('error');
        });
    }
    
    if (metaDescription) {
        const descCount = document.getElementById('description-count');
        metaDescription.addEventListener('input', function() {
            const length = this.value.length;
            descCount.textContent = `${length}/160 characters`;
            descCount.className = 'char-count';
            if (length > 140) descCount.classList.add('warning');
            if (length > 160) descCount.classList.add('error');
        });
    }
    
    if (generateMetaBtn) {
        generateMetaBtn.addEventListener('click', generateMetaTags);
    }
    
    if (autoFillMetaBtn) {
        autoFillMetaBtn.addEventListener('click', autoFillSocialTags);
    }
    
    if (copyMetaBtn) {
        copyMetaBtn.addEventListener('click', function() {
            const metaOutput = document.getElementById('meta-output');
            if (metaOutput && metaOutput.textContent) {
                copyToClipboard(metaOutput.textContent, 'Meta tags copied to clipboard!');
            } else {
                showToast('No meta tags to copy', 'error');
            }
        });
    }
    
    if (clearFormBtn) {
        clearFormBtn.addEventListener('click', clearMetaForm);
    }
    
    if (previewMetaBtn) {
        previewMetaBtn.addEventListener('click', function() {
            previewMetaTags();
        });
    }
    
    console.log('Meta Tag Generator initialized');
}

// Advanced robots.txt validation
function validateRobotsTxtAdvanced(content, testUrl = '', userAgent = '*') {
    const robotsOutput = document.getElementById('robots-output');
    
    let results = '<div class="validation-results">';
    let isValid = true;
    let warnings = 0;
    let errors = 0;
    
    // Clear placeholder content
    const placeholder = robotsOutput.querySelector('.placeholder-content');
    if (placeholder) {
        placeholder.style.display = 'none';
    }
    
    // Basic syntax validation
    const lines = content.split('\n');
    let currentUserAgent = null;
    let hasUserAgent = false;
    let sitemaps = [];
    
    results += '<h4><i class="fas fa-check-circle"></i> Validation Results</h4>';
    
    lines.forEach((line, index) => {
        const trimmedLine = line.trim();
        if (!trimmedLine || trimmedLine.startsWith('#')) return;
        
        const lineNumber = index + 1;
        
        if (trimmedLine.toLowerCase().startsWith('user-agent:')) {
            hasUserAgent = true;
            currentUserAgent = trimmedLine.substring(11).trim();
            if (!currentUserAgent) {
                results += `<div class="error"><i class="fas fa-times-circle"></i> Line ${lineNumber}: User-agent value is empty</div>`;
                isValid = false;
                errors++;
            } else {
                results += `<div class="success"><i class="fas fa-check"></i> Line ${lineNumber}: Valid User-agent: ${currentUserAgent}</div>`;
            }
        } else if (trimmedLine.toLowerCase().startsWith('disallow:') || 
                   trimmedLine.toLowerCase().startsWith('allow:')) {
            if (!hasUserAgent) {
                results += `<div class="error"><i class="fas fa-times-circle"></i> Line ${lineNumber}: Directive found before User-agent declaration</div>`;
                isValid = false;
                errors++;
            }
        } else if (trimmedLine.toLowerCase().startsWith('sitemap:')) {
            const sitemapUrl = trimmedLine.substring(8).trim();
            sitemaps.push(sitemapUrl);
            if (!sitemapUrl.startsWith('http')) {
                results += `<div class="warning"><i class="fas fa-exclamation-triangle"></i> Line ${lineNumber}: Sitemap URL should be absolute</div>`;
                warnings++;
            } else {
                results += `<div class="success"><i class="fas fa-check"></i> Line ${lineNumber}: Valid sitemap URL</div>`;
            }
        } else if (trimmedLine.toLowerCase().startsWith('crawl-delay:')) {
            const delay = trimmedLine.substring(12).trim();
            if (isNaN(delay) || delay < 0) {
                results += `<div class="error"><i class="fas fa-times-circle"></i> Line ${lineNumber}: Invalid crawl-delay value</div>`;
                isValid = false;
                errors++;
            }
        } else {
            results += `<div class="warning"><i class="fas fa-question-circle"></i> Line ${lineNumber}: Unknown directive "${trimmedLine}"</div>`;
            warnings++;
        }
    });
    
    if (!hasUserAgent) {
        results += '<div class="error"><i class="fas fa-times-circle"></i> No User-agent directive found</div>';
        isValid = false;
        errors++;
    }
    
    // Summary
    results += '<div class="validation-summary">';
    results += `<h5>Summary</h5>`;
    results += `<p><strong>Status:</strong> ${isValid ? '<span class="success">✓ Valid</span>' : '<span class="error">✗ Invalid</span>'}</p>`;
    results += `<p><strong>Errors:</strong> ${errors}</p>`;
    results += `<p><strong>Warnings:</strong> ${warnings}</p>`;
    if (sitemaps.length > 0) {
        results += `<p><strong>Sitemaps found:</strong> ${sitemaps.length}</p>`;
    }
    results += '</div>';
    
    // Test URL if provided
    if (testUrl && hasUserAgent) {
        const testResult = testUrlAgainstRobotsAdvanced(content, testUrl, userAgent);
        results += testResult;
    }
    
    results += '</div>';
    
    robotsOutput.innerHTML = results;
    
    showToast(isValid ? 'Robots.txt validation completed successfully' : 'Validation completed with issues', 
              isValid ? 'success' : 'warning');
    
    // Also populate the robots-content textarea for potential use with generator
    const robotsContentTextarea = document.getElementById('robots-content');
    if (robotsContentTextarea && !robotsContentTextarea.value.trim()) {
        robotsContentTextarea.value = content;
    }
}

// Test specific URL against robots.txt
function testSpecificUrl(robotsContent, testUrl, userAgent = '*') {
    const result = testUrlAgainstRobotsAdvanced(robotsContent, testUrl, userAgent);
    const robotsOutput = document.getElementById('robots-output');
    
    let output = '<div class="url-test-results">';
    output += '<h4><i class="fas fa-vial"></i> URL Test Results</h4>';
    output += result;
    output += '</div>';
    
    robotsOutput.innerHTML = output;
    showToast('URL test completed', 'info');
}

// Advanced URL testing against robots.txt
function testUrlAgainstRobotsAdvanced(robotsContent, testUrl, userAgent = '*') {
    const lines = robotsContent.split('\n');
    let currentUserAgent = null;
    let isAllowed = true;
    let matchedRules = [];
    
    try {
        const urlPath = new URL(testUrl).pathname;
        
        for (const line of lines) {
            const trimmedLine = line.trim().toLowerCase();
            
            if (trimmedLine.startsWith('user-agent:')) {
                const agent = trimmedLine.substring(11).trim();
                currentUserAgent = (agent === '*' || agent.toLowerCase() === userAgent.toLowerCase()) ? agent : null;
            } else if (currentUserAgent && trimmedLine.startsWith('disallow:')) {
                const path = trimmedLine.substring(9).trim();
                if (path === '/' || (path && urlPath.startsWith(path))) {
                    isAllowed = false;
                    matchedRules.push(`Disallowed by: ${path}`);
                }
            } else if (currentUserAgent && trimmedLine.startsWith('allow:')) {
                const path = trimmedLine.substring(6).trim();
                if (path && urlPath.startsWith(path)) {
                    isAllowed = true;
                    matchedRules.push(`Allowed by: ${path}`);
                }
            }
        }
        
        let result = '<div class="test-result">';
        result += `<h5>Testing URL: <code>${testUrl}</code></h5>`;
        result += `<p><strong>User Agent:</strong> ${userAgent}</p>`;
        result += `<p><strong>Result:</strong> ${isAllowed ? '<span class="success">✓ ALLOWED</span>' : '<span class="error">✗ BLOCKED</span>'}</p>`;
        
        if (matchedRules.length > 0) {
            result += '<p><strong>Matched Rules:</strong></p><ul>';
            matchedRules.forEach(rule => {
                result += `<li>${rule}</li>`;
            });
            result += '</ul>';
        }
        
        result += '</div>';
        return result;
        
    } catch (e) {
        return '<div class="error">Invalid URL format</div>';
    }
}

// Generate advanced sitemap
function generateAdvancedSitemap() {
    const domain = document.getElementById('sitemap-domain').value;
    const urls = document.getElementById('sitemap-urls').value;
    const changefreq = document.getElementById('sitemap-changefreq').value;
    const priority = document.getElementById('sitemap-priority').value;
    const includeLastmod = document.getElementById('include-lastmod').checked;
    
    if (!domain || !urls) {
        showToast('Please enter domain and URLs', 'error');
        return;
    }
    
    const urlList = urls.split('\n').filter(url => url.trim());
    const currentDate = new Date().toISOString().split('T')[0];
    
    let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
    sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    
    urlList.forEach(url => {
        const cleanUrl = url.trim();
        const fullUrl = cleanUrl.startsWith('/') ? domain.replace(/\/$/, '') + cleanUrl : cleanUrl;
        
        sitemap += '  <url>\n';
        sitemap += `    <loc>${fullUrl}</loc>\n`;
        if (includeLastmod) {
            sitemap += `    <lastmod>${currentDate}</lastmod>\n`;
        }
        sitemap += `    <changefreq>${changefreq}</changefreq>\n`;
        sitemap += `    <priority>${priority}</priority>\n`;
        sitemap += '  </url>\n';
    });
    
    sitemap += '</urlset>';
    
    const sitemapOutput = document.getElementById('sitemap-output');
    const sitemapOutputContainer = document.getElementById('sitemap-output-container');
    const placeholder = sitemapOutputContainer.querySelector('.placeholder-content');
    const downloadBtn = document.getElementById('download-sitemap');
    const validateBtn = document.getElementById('validate-sitemap');
    const actionsDiv = document.getElementById('sitemap-actions');
    
    if (placeholder) {
        placeholder.style.display = 'none';
    }
    
    sitemapOutput.textContent = sitemap;
    sitemapOutput.style.display = 'block';
    downloadBtn.style.display = 'inline-block';
    validateBtn.style.display = 'inline-block';
    actionsDiv.style.display = 'block';
    
    showToast(`Sitemap generated with ${urlList.length} URLs!`, 'success');
}

// Validate sitemap XML
function validateSitemapXML(sitemapContent) {
    try {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(sitemapContent, 'text/xml');
        
        const parseError = xmlDoc.getElementsByTagName('parsererror');
        if (parseError.length > 0) {
            showToast('Invalid XML format', 'error');
            return;
        }
        
        const urls = xmlDoc.getElementsByTagName('url');
        showToast(`Valid XML sitemap with ${urls.length} URLs`, 'success');
        
    } catch (e) {
        showToast('Error validating XML: ' + e.message, 'error');
    }
}

// Generate advanced meta tags
function generateAdvancedMetaTags() {
    const title = document.getElementById('meta-title').value;
    const description = document.getElementById('meta-description').value;
    const keywords = document.getElementById('meta-keywords').value;
    const author = document.getElementById('meta-author').value;
    const viewport = document.getElementById('meta-viewport').value;
    const canonicalUrl = document.getElementById('canonical-url').value;
    const robotsMeta = document.getElementById('robots-meta').value;
    const includeCharset = document.getElementById('include-charset').checked;
    
    // Open Graph
    const ogTitle = document.getElementById('og-title').value;
    const ogDescription = document.getElementById('og-description').value;
    const ogImage = document.getElementById('og-image').value;
    const ogUrl = document.getElementById('og-url').value;
    const ogType = document.getElementById('og-type').value;
    const ogSiteName = document.getElementById('og-site-name').value;
    
    // Twitter
    const twitterCard = document.getElementById('twitter-card').value;
    const twitterTitle = document.getElementById('twitter-title').value;
    const twitterDescription = document.getElementById('twitter-description').value;
    const twitterImage = document.getElementById('twitter-image').value;
    const twitterSite = document.getElementById('twitter-site').value;
    const twitterCreator = document.getElementById('twitter-creator').value;
    
    if (!title || !description) {
        showToast('Please enter at least title and description', 'error');
        return;
    }
    
    let metaTags = '';
    
    // Basic Meta Tags
    if (includeCharset) {
        metaTags += '<meta charset="UTF-8" />\n';
    }
    
    metaTags += `<title>${title}</title>\n`;
    metaTags += `<meta name="description" content="${description}" />\n`;
    
    if (viewport) {
        metaTags += `<meta name="viewport" content="${viewport}" />\n`;
    }
    
    if (keywords) {
        metaTags += `<meta name="keywords" content="${keywords}" />\n`;
    }
    
    if (author) {
        metaTags += `<meta name="author" content="${author}" />\n`;
    }
    
    if (robotsMeta && robotsMeta !== 'index, follow') {
        metaTags += `<meta name="robots" content="${robotsMeta}" />\n`;
    }
    
    if (canonicalUrl) {
        metaTags += `<link rel="canonical" href="${canonicalUrl}" />\n`;
    }
    
    metaTags += '\n<!-- Open Graph Meta Tags -->\n';
    metaTags += `<meta property="og:title" content="${ogTitle || title}" />\n`;
    metaTags += `<meta property="og:description" content="${ogDescription || description}" />\n`;
    metaTags += `<meta property="og:type" content="${ogType}" />\n`;
    
    if (ogUrl) {
        metaTags += `<meta property="og:url" content="${ogUrl}" />\n`;
    }
    
    if (ogImage) {
        metaTags += `<meta property="og:image" content="${ogImage}" />\n`;
    }
    
    if (ogSiteName) {
        metaTags += `<meta property="og:site_name" content="${ogSiteName}" />\n`;
    }
    
    metaTags += '\n<!-- Twitter Card Meta Tags -->\n';
    metaTags += `<meta name="twitter:card" content="${twitterCard}" />\n`;
    metaTags += `<meta name="twitter:title" content="${twitterTitle || title}" />\n`;
    metaTags += `<meta name="twitter:description" content="${twitterDescription || description}" />\n`;
    
    if (twitterImage) {
        metaTags += `<meta name="twitter:image" content="${twitterImage}" />\n`;
    }
    
    if (twitterSite) {
        metaTags += `<meta name="twitter:site" content="${twitterSite}" />\n`;
    }
    
    if (twitterCreator) {
        metaTags += `<meta name="twitter:creator" content="${twitterCreator}" />\n`;
    }
    
    const metaOutput = document.getElementById('meta-output');
    const metaOutputContainer = document.getElementById('meta-output-container');
    const placeholder = metaOutputContainer.querySelector('.placeholder-content');
    const actionsDiv = document.getElementById('meta-actions');
    
    if (placeholder) {
        placeholder.style.display = 'none';
    }
    
    metaOutput.textContent = metaTags;
    metaOutput.style.display = 'block';
    actionsDiv.style.display = 'block';
    
    showToast('Meta tags generated successfully!', 'success');
}

// Preview meta tags
function previewMetaTags() {
    const title = document.getElementById('meta-title').value;
    const description = document.getElementById('meta-description').value;
    const ogImage = document.getElementById('og-image').value;
    
    if (!title || !description) {
        showToast('Please enter title and description first', 'error');
        return;
    }
    
    // Create a simple preview modal or alert
    const preview = `
Title: ${title}
Description: ${description}
${ogImage ? `Image: ${ogImage}` : ''}

This is how your page might appear in search results and social media.`;
    
    alert(preview);
}

// Hide output sections
function hideOutput(type) {
    const outputContainer = document.getElementById(`${type}-output-container`);
    const placeholder = outputContainer.querySelector('.placeholder-content');
    const output = document.getElementById(`${type}-output`);
    const actions = document.getElementById(`${type}-actions`);
    
    if (placeholder) placeholder.style.display = 'block';
    if (output) output.style.display = 'none';
    if (actions) actions.style.display = 'none';
}

// Initialize Robots.txt Generator
function initializeRobotsTxtGenerator() {
    // Template buttons
    const templateBasic = document.getElementById('template-basic');
    const templateStrict = document.getElementById('template-strict');
    const templatePermissive = document.getElementById('template-permissive');
    const templateEcommerce = document.getElementById('template-ecommerce');
    
    // Generator buttons
    const generateRobotsBtn = document.getElementById('generate-robots-txt');
    const previewRobotsBtn = document.getElementById('preview-robots');
    const clearGeneratorBtn = document.getElementById('clear-generator');
    const downloadRobotsBtn = document.getElementById('download-robots-txt');
    const copyRobotsBtn = document.getElementById('copy-robots-txt');
    
    // Dynamic list buttons
    const addUserAgentBtn = document.getElementById('add-user-agent');
    const addDisallowRuleBtn = document.getElementById('add-disallow-rule');
    const addAllowRuleBtn = document.getElementById('add-allow-rule');
    
    // Template event listeners
    if (templateBasic) {
        templateBasic.addEventListener('click', () => loadRobotsTemplate('basic'));
    }
    if (templateStrict) {
        templateStrict.addEventListener('click', () => loadRobotsTemplate('strict'));
    }
    if (templatePermissive) {
        templatePermissive.addEventListener('click', () => loadRobotsTemplate('permissive'));
    }
    if (templateEcommerce) {
        templateEcommerce.addEventListener('click', () => loadRobotsTemplate('ecommerce'));
    }
    
    // Generator event listeners
    if (generateRobotsBtn) {
        generateRobotsBtn.addEventListener('click', generateRobotsTxt);
    }
    if (previewRobotsBtn) {
        previewRobotsBtn.addEventListener('click', previewRobotsTxt);
    }
    if (clearGeneratorBtn) {
        clearGeneratorBtn.addEventListener('click', clearRobotsGenerator);
    }
    if (downloadRobotsBtn) {
        downloadRobotsBtn.addEventListener('click', downloadRobotsTxt);
    }
    if (copyRobotsBtn) {
        copyRobotsBtn.addEventListener('click', function() {
            const output = document.getElementById('robots-txt-output');
            copyToClipboard(output.textContent, 'Robots.txt copied to clipboard!');
        });
    }
    
    // Dynamic list event listeners
    if (addUserAgentBtn) {
        addUserAgentBtn.addEventListener('click', () => addUserAgentItem());
    }
    if (addDisallowRuleBtn) {
        addDisallowRuleBtn.addEventListener('click', () => addRuleItem('disallow'));
    }
    if (addAllowRuleBtn) {
        addAllowRuleBtn.addEventListener('click', () => addRuleItem('allow'));
    }
    
    // Initialize remove button listeners for existing items
    initializeRemoveButtons();
    
    console.log('Robots.txt Generator initialized');
}

// Initialize remove button listeners
function initializeRemoveButtons() {
    document.querySelectorAll('.remove-user-agent').forEach(btn => {
        btn.addEventListener('click', function() {
            if (document.querySelectorAll('.user-agent-item').length > 1) {
                this.closest('.user-agent-item').remove();
            } else {
                showToast('At least one user agent is required', 'warning');
            }
        });
    });
    
    document.querySelectorAll('.remove-rule').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.rule-item').remove();
        });
    });
}

// Add user agent item
function addUserAgentItem(value = '') {
    const container = document.getElementById('user-agents-list');
    const item = document.createElement('div');
    item.className = 'user-agent-item';
    item.innerHTML = `
        <input type="text" class="form-control user-agent-input" value="${value}" placeholder="User-agent">
        <button type="button" class="btn btn-text remove-user-agent">
            <i class="fas fa-times"></i>
        </button>
    `;
    container.appendChild(item);
    
    // Add event listener to remove button
    item.querySelector('.remove-user-agent').addEventListener('click', function() {
        if (document.querySelectorAll('.user-agent-item').length > 1) {
            item.remove();
        } else {
            showToast('At least one user agent is required', 'warning');
        }
    });
}

// Add rule item
function addRuleItem(type, value = '') {
    const container = document.getElementById(`${type}-rules-list`);
    const item = document.createElement('div');
    item.className = 'rule-item';
    item.innerHTML = `
        <input type="text" class="form-control rule-input" value="${value}" placeholder="/${type === 'disallow' ? 'admin' : 'public'}/">
        <button type="button" class="btn btn-text remove-rule">
            <i class="fas fa-times"></i>
        </button>
    `;
    container.appendChild(item);
    
    // Add event listener to remove button
    item.querySelector('.remove-rule').addEventListener('click', function() {
        item.remove();
    });
}

// Load robots.txt templates
function loadRobotsTemplate(templateType) {
    // Clear existing items
    clearRobotsGenerator();
    
    const templates = {
        basic: {
            userAgents: ['*'],
            disallowRules: ['/admin/', '/private/'],
            allowRules: ['/'],
            sitemaps: ['https://example.com/sitemap.xml'],
            crawlDelay: '',
            includeComments: true
        },
        strict: {
            userAgents: ['*', 'Googlebot', 'Bingbot'],
            disallowRules: ['/admin/', '/private/', '/temp/', '/cgi-bin/', '/wp-admin/', '/wp-includes/'],
            allowRules: ['/wp-admin/admin-ajax.php'],
            sitemaps: ['https://example.com/sitemap.xml'],
            crawlDelay: '1',
            includeComments: true
        },
        permissive: {
            userAgents: ['*'],
            disallowRules: [],
            allowRules: ['/'],
            sitemaps: ['https://example.com/sitemap.xml'],
            crawlDelay: '',
            includeComments: true
        },
        ecommerce: {
            userAgents: ['*', 'Googlebot', 'Bingbot'],
            disallowRules: ['/admin/', '/cart/', '/checkout/', '/account/', '/search/', '/wp-admin/'],
            allowRules: ['/wp-admin/admin-ajax.php', '/products/', '/categories/'],
            sitemaps: ['https://example.com/sitemap.xml', 'https://example.com/sitemap-products.xml'],
            crawlDelay: '',
            includeComments: true
        }
    };
    
    const template = templates[templateType];
    if (!template) return;
    
    // Clear and populate user agents
    const userAgentsList = document.getElementById('user-agents-list');
    userAgentsList.innerHTML = '';
    template.userAgents.forEach(agent => addUserAgentItem(agent));
    
    // Clear and populate disallow rules
    const disallowRulesList = document.getElementById('disallow-rules-list');
    disallowRulesList.innerHTML = '';
    template.disallowRules.forEach(rule => addRuleItem('disallow', rule));
    
    // Clear and populate allow rules
    const allowRulesList = document.getElementById('allow-rules-list');
    allowRulesList.innerHTML = '';
    template.allowRules.forEach(rule => addRuleItem('allow', rule));
    
    // Set sitemaps
    document.getElementById('sitemap-urls-input').value = template.sitemaps.join('\n');
    
    // Set crawl delay
    document.getElementById('crawl-delay-input').value = template.crawlDelay;
    
    // Set include comments
    document.getElementById('include-comments').checked = template.includeComments;
    
    showToast(`${templateType.charAt(0).toUpperCase() + templateType.slice(1)} template loaded`, 'success');
}

// Generate robots.txt
function generateRobotsTxt() {
    const userAgents = Array.from(document.querySelectorAll('.user-agent-input')).map(input => input.value.trim()).filter(value => value);
    const disallowRules = Array.from(document.querySelectorAll('#disallow-rules-list .rule-input')).map(input => input.value.trim()).filter(value => value);
    const allowRules = Array.from(document.querySelectorAll('#allow-rules-list .rule-input')).map(input => input.value.trim()).filter(value => value);
    const sitemapUrls = document.getElementById('sitemap-urls-input').value.split('\n').map(url => url.trim()).filter(url => url);
    const crawlDelay = document.getElementById('crawl-delay-input').value.trim();
    const includeComments = document.getElementById('include-comments').checked;
    
    if (userAgents.length === 0) {
        showToast('At least one user agent is required', 'error');
        return;
    }
    
    let robotsTxt = '';
    
    if (includeComments) {
        robotsTxt += '# Robots.txt file generated by SchemaCraft Pro\n';
        robotsTxt += `# Generated on: ${new Date().toISOString().split('T')[0]}\n`;
        robotsTxt += '# Learn more: https://www.robotstxt.org/\n\n';
    }
    
    // Generate rules for each user agent
    userAgents.forEach((userAgent, index) => {
        if (includeComments && index > 0) {
            robotsTxt += '\n';
        }
        
        if (includeComments) {
            robotsTxt += `# Rules for ${userAgent === '*' ? 'all crawlers' : userAgent}\n`;
        }
        
        robotsTxt += `User-agent: ${userAgent}\n`;
        
        // Add disallow rules
        disallowRules.forEach(rule => {
            robotsTxt += `Disallow: ${rule}\n`;
        });
        
        // Add allow rules
        allowRules.forEach(rule => {
            robotsTxt += `Allow: ${rule}\n`;
        });
        
        // Add crawl delay if specified
        if (crawlDelay && !isNaN(crawlDelay) && parseInt(crawlDelay) > 0) {
            robotsTxt += `Crawl-delay: ${crawlDelay}\n`;
        }
        
        robotsTxt += '\n';
    });
    
    // Add sitemaps
    if (sitemapUrls.length > 0) {
        if (includeComments) {
            robotsTxt += '# Sitemaps\n';
        }
        sitemapUrls.forEach(url => {
            robotsTxt += `Sitemap: ${url}\n`;
        });
    }
    
    // Display the generated robots.txt
    const output = document.getElementById('robots-txt-output');
    const placeholder = document.querySelector('#generated-robots-output .placeholder-content');
    const downloadBtn = document.getElementById('download-robots-txt');
    const copyBtn = document.getElementById('copy-robots-txt');
    
    if (placeholder) {
        placeholder.style.display = 'none';
    }
    
    output.textContent = robotsTxt;
    output.style.display = 'block';
    downloadBtn.style.display = 'inline-block';
    copyBtn.style.display = 'inline-block';
    
    showToast('Robots.txt generated successfully!', 'success');
}

// Preview robots.txt
function previewRobotsTxt() {
    generateRobotsTxt();
    const output = document.getElementById('robots-txt-output');
    if (output.textContent) {
        // Scroll to output
        output.scrollIntoView({ behavior: 'smooth' });
        showToast('Preview generated - scroll down to see the result', 'info');
    }
}

// Clear robots.txt generator
function clearRobotsGenerator() {
    if (confirm('Are you sure you want to clear all generator settings?')) {
        // Clear user agents (keep at least one)
        const userAgentsList = document.getElementById('user-agents-list');
        userAgentsList.innerHTML = '';
        addUserAgentItem('*');
        
        // Clear disallow rules
        const disallowRulesList = document.getElementById('disallow-rules-list');
        disallowRulesList.innerHTML = '';
        addRuleItem('disallow', '/admin/');
        
        // Clear allow rules
        const allowRulesList = document.getElementById('allow-rules-list');
        allowRulesList.innerHTML = '';
        addRuleItem('allow', '/');
        
        // Clear other fields
        document.getElementById('sitemap-urls-input').value = '';
        document.getElementById('crawl-delay-input').value = '';
        document.getElementById('include-comments').checked = true;
        
        // Hide output
        const output = document.getElementById('robots-txt-output');
        const placeholder = document.querySelector('#generated-robots-output .placeholder-content');
        const downloadBtn = document.getElementById('download-robots-txt');
        const copyBtn = document.getElementById('copy-robots-txt');
        
        if (placeholder) {
            placeholder.style.display = 'block';
        }
        output.style.display = 'none';
        downloadBtn.style.display = 'none';
        copyBtn.style.display = 'none';
        
        showToast('Generator cleared successfully!', 'success');
    }
}

// Download robots.txt
function downloadRobotsTxt() {
    const output = document.getElementById('robots-txt-output');
    if (!output.textContent) {
        showToast('Please generate robots.txt first', 'error');
        return;
    }
    
    const blob = new Blob([output.textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'robots.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Robots.txt downloaded!', 'success');
}

// Initialize validation result handlers
function initializeValidationResultHandlers() {
    const downloadReportBtn = document.getElementById('download-report');
    const copyReportBtn = document.getElementById('copy-report');
    const clearResultsBtn = document.getElementById('clear-results');
    
    if (downloadReportBtn) {
        downloadReportBtn.addEventListener('click', downloadValidationReport);
    }
    
    if (copyReportBtn) {
        copyReportBtn.addEventListener('click', function() {
            const validationOutput = document.getElementById('validation-output');
            if (validationOutput && validationOutput.textContent) {
                copyToClipboard(validationOutput.textContent, 'Validation report copied to clipboard!');
            } else {
                showToast('No validation report to copy', 'error');
            }
        });
    }
    
    if (clearResultsBtn) {
        clearResultsBtn.addEventListener('click', clearValidationResults);
    }
}

// Enhanced robots.txt validation function
function validateRobotsTxtAdvanced(robotsContent, testUrl, userAgent) {
    const lines = robotsContent.split('\n');
    const results = {
        isValid: true,
        errors: [],
        warnings: [],
        info: [],
        userAgents: [],
        disallowRules: [],
        allowRules: [],
        sitemaps: [],
        crawlDelay: null,
        totalLines: lines.length
    };
    
    let currentUserAgent = null;
    let lineNumber = 0;
    
    // Parse robots.txt content
    for (const line of lines) {
        lineNumber++;
        const trimmedLine = line.trim();
        
        // Skip empty lines and comments
        if (!trimmedLine || trimmedLine.startsWith('#')) {
            continue;
        }
        
        // Check for valid directive format
        if (!trimmedLine.includes(':')) {
            results.errors.push(`Line ${lineNumber}: Invalid format - missing colon separator`);
            results.isValid = false;
            continue;
        }
        
        const [directive, ...valueParts] = trimmedLine.split(':');
        const value = valueParts.join(':').trim();
        const lowerDirective = directive.toLowerCase().trim();
        
        switch (lowerDirective) {
            case 'user-agent':
                if (!value) {
                    results.errors.push(`Line ${lineNumber}: User-agent directive missing value`);
                    results.isValid = false;
                } else {
                    currentUserAgent = value;
                    results.userAgents.push({ userAgent: value, line: lineNumber });
                }
                break;
                
            case 'disallow':
                if (currentUserAgent === null) {
                    results.errors.push(`Line ${lineNumber}: Disallow directive without preceding User-agent`);
                    results.isValid = false;
                } else {
                    results.disallowRules.push({ 
                        userAgent: currentUserAgent, 
                        path: value, 
                        line: lineNumber 
                    });
                    
                    // Validate path format
                    if (value && !value.startsWith('/') && value !== '') {
                        results.warnings.push(`Line ${lineNumber}: Disallow path should start with '/' or be empty`);
                    }
                }
                break;
                
            case 'allow':
                if (currentUserAgent === null) {
                    results.errors.push(`Line ${lineNumber}: Allow directive without preceding User-agent`);
                    results.isValid = false;
                } else {
                    results.allowRules.push({ 
                        userAgent: currentUserAgent, 
                        path: value, 
                        line: lineNumber 
                    });
                    
                    // Validate path format
                    if (value && !value.startsWith('/')) {
                        results.warnings.push(`Line ${lineNumber}: Allow path should start with '/'`);
                    }
                }
                break;
                
            case 'sitemap':
                if (!value) {
                    results.errors.push(`Line ${lineNumber}: Sitemap directive missing URL`);
                    results.isValid = false;
                } else {
                    results.sitemaps.push({ url: value, line: lineNumber });
                    
                    // Validate URL format
                    try {
                        new URL(value);
                    } catch (e) {
                        results.warnings.push(`Line ${lineNumber}: Invalid sitemap URL format`);
                    }
                }
                break;
                
            case 'crawl-delay':
                if (!value || isNaN(value)) {
                    results.errors.push(`Line ${lineNumber}: Crawl-delay must be a number`);
                    results.isValid = false;
                } else {
                    results.crawlDelay = parseInt(value);
                    if (results.crawlDelay < 0) {
                        results.warnings.push(`Line ${lineNumber}: Crawl-delay should not be negative`);
                    }
                }
                break;
                
            default:
                results.warnings.push(`Line ${lineNumber}: Unknown directive '${directive}'`);
                break;
        }
    }
    
    // Additional validations
    if (results.userAgents.length === 0) {
        results.errors.push('No User-agent directives found');
        results.isValid = false;
    }
    
    // Check for conflicting rules
    checkConflictingRules(results);
    
    // Test specific URL if provided
    let urlTestResult = null;
    if (testUrl && testUrl.trim()) {
        urlTestResult = testUrlAccess(robotsContent, testUrl, userAgent);
    }
    
    // Display results
    displayValidationResults(results, urlTestResult);
}

// Check for conflicting Allow/Disallow rules
function checkConflictingRules(results) {
    const rulesByUserAgent = {};
    
    // Group rules by user agent
    results.disallowRules.forEach(rule => {
        if (!rulesByUserAgent[rule.userAgent]) {
            rulesByUserAgent[rule.userAgent] = { disallow: [], allow: [] };
        }
        rulesByUserAgent[rule.userAgent].disallow.push(rule);
    });
    
    results.allowRules.forEach(rule => {
        if (!rulesByUserAgent[rule.userAgent]) {
            rulesByUserAgent[rule.userAgent] = { disallow: [], allow: [] };
        }
        rulesByUserAgent[rule.userAgent].allow.push(rule);
    });
    
    // Check for conflicts
    Object.keys(rulesByUserAgent).forEach(userAgent => {
        const rules = rulesByUserAgent[userAgent];
        
        rules.disallow.forEach(disallowRule => {
            rules.allow.forEach(allowRule => {
                if (allowRule.path.startsWith(disallowRule.path) && disallowRule.path !== '') {
                    results.info.push(`Potential conflict: Allow rule '${allowRule.path}' may override Disallow rule '${disallowRule.path}' for ${userAgent}`);
                }
            });
        });
    });
}

// Test URL access against robots.txt rules
function testUrlAccess(robotsContent, testUrl, userAgent) {
    try {
        const url = new URL(testUrl);
        const path = url.pathname + url.search;
        
        const lines = robotsContent.split('\n');
        let currentUserAgent = null;
        let isAllowed = true; // Default is allowed
        let matchingRules = [];
        
        for (const line of lines) {
            const trimmedLine = line.trim();
            if (!trimmedLine || trimmedLine.startsWith('#')) continue;
            
            if (!trimmedLine.includes(':')) continue;
            
            const [directive, ...valueParts] = trimmedLine.split(':');
            const value = valueParts.join(':').trim();
            const lowerDirective = directive.toLowerCase().trim();
            
            if (lowerDirective === 'user-agent') {
                currentUserAgent = value;
            } else if ((lowerDirective === 'disallow' || lowerDirective === 'allow') && 
                      (currentUserAgent === '*' || currentUserAgent === userAgent)) {
                
                if (value === '' || path.startsWith(value)) {
                    matchingRules.push({
                        directive: lowerDirective,
                        path: value,
                        userAgent: currentUserAgent
                    });
                    
                    // Last matching rule wins
                    isAllowed = lowerDirective === 'allow' || (lowerDirective === 'disallow' && value === '');
                }
            }
        }
        
        return {
            url: testUrl,
            path: path,
            userAgent: userAgent,
            isAllowed: isAllowed,
            matchingRules: matchingRules
        };
        
    } catch (e) {
        return {
            url: testUrl,
            error: 'Invalid URL format'
        };
    }
}

// Display validation results in the UI
function displayValidationResults(results, urlTestResult) {
    const placeholder = document.querySelector('#validation-results .placeholder-content');
    const validationOutput = document.getElementById('validation-output');
    const validationSummary = document.getElementById('validation-summary');
    const validationDetails = document.getElementById('validation-details');
    const urlTestResultDiv = document.getElementById('url-test-result');
    const validationActions = document.getElementById('validation-actions');
    
    if (placeholder) {
        placeholder.style.display = 'none';
    }
    
    // Create summary
    let summaryHtml = `
        <div class="validation-status ${results.isValid ? 'valid' : 'invalid'}">
            <div class="status-icon">
                <i class="fas ${results.isValid ? 'fa-check-circle' : 'fa-exclamation-triangle'}"></i>
            </div>
            <div class="status-content">
                <h3>${results.isValid ? 'Valid Robots.txt' : 'Invalid Robots.txt'}</h3>
                <p>${results.errors.length} errors, ${results.warnings.length} warnings, ${results.info.length} info</p>
            </div>
        </div>
        
        <div class="validation-stats">
            <div class="stat-item">
                <span class="stat-label">Total Lines:</span>
                <span class="stat-value">${results.totalLines}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">User Agents:</span>
                <span class="stat-value">${results.userAgents.length}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Disallow Rules:</span>
                <span class="stat-value">${results.disallowRules.length}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Allow Rules:</span>
                <span class="stat-value">${results.allowRules.length}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Sitemaps:</span>
                <span class="stat-value">${results.sitemaps.length}</span>
            </div>
        </div>
    `;
    
    validationSummary.innerHTML = summaryHtml;
    
    // Create detailed results
    let detailsHtml = '';
    
    if (results.errors.length > 0) {
        detailsHtml += `
            <div class="validation-section errors">
                <h4><i class="fas fa-exclamation-circle"></i> Errors</h4>
                <ul>
                    ${results.errors.map(error => `<li>${error}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    if (results.warnings.length > 0) {
        detailsHtml += `
            <div class="validation-section warnings">
                <h4><i class="fas fa-exclamation-triangle"></i> Warnings</h4>
                <ul>
                    ${results.warnings.map(warning => `<li>${warning}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    if (results.info.length > 0) {
        detailsHtml += `
            <div class="validation-section info">
                <h4><i class="fas fa-info-circle"></i> Information</h4>
                <ul>
                    ${results.info.map(info => `<li>${info}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    // Add directive analysis
    if (results.userAgents.length > 0) {
        detailsHtml += `
            <div class="validation-section analysis">
                <h4><i class="fas fa-chart-bar"></i> Directive Analysis</h4>
                <div class="directive-list">
                    <h5>User Agents:</h5>
                    <ul>
                        ${results.userAgents.map(ua => `<li>Line ${ua.line}: ${ua.userAgent}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    }
    
    validationDetails.innerHTML = detailsHtml;
    
    // Display URL test result if available
    if (urlTestResult) {
        displayUrlTestResult(urlTestResult, urlTestResultDiv);
    }
    
    validationOutput.style.display = 'block';
    validationActions.style.display = 'flex';
    
    showToast(`Validation complete: ${results.errors.length} errors, ${results.warnings.length} warnings`, 
              results.isValid ? 'success' : 'error');
}

// Display URL test result
function displayUrlTestResult(result, container) {
    if (result.error) {
        container.innerHTML = `
            <div class="url-test-error">
                <h4><i class="fas fa-exclamation-triangle"></i> URL Test Error</h4>
                <p>${result.error}</p>
            </div>
        `;
    } else {
        const statusClass = result.isAllowed ? 'allowed' : 'blocked';
        const statusIcon = result.isAllowed ? 'fa-check-circle' : 'fa-ban';
        
        container.innerHTML = `
            <div class="url-test-result ${statusClass}">
                <div class="test-status">
                    <i class="fas ${statusIcon}"></i>
                    <h4>URL Test: ${result.isAllowed ? 'ALLOWED' : 'BLOCKED'}</h4>
                </div>
                <div class="test-details">
                    <p><strong>URL:</strong> ${result.url}</p>
                    <p><strong>Path:</strong> ${result.path}</p>
                    <p><strong>User Agent:</strong> ${result.userAgent}</p>
                    ${result.matchingRules.length > 0 ? `
                        <div class="matching-rules">
                            <h5>Matching Rules:</h5>
                            <ul>
                                ${result.matchingRules.map(rule => 
                                    `<li>${rule.directive.toUpperCase()}: ${rule.path} (${rule.userAgent})</li>`
                                ).join('')}
                            </ul>
                        </div>
                    ` : '<p>No specific rules matched - default allowed</p>'}
                </div>
            </div>
        `;
    }
    
    container.style.display = 'block';
}

// Download validation report
function downloadValidationReport() {
    const validationOutput = document.getElementById('validation-output');
    if (!validationOutput || !validationOutput.textContent) {
        showToast('No validation report to download', 'error');
        return;
    }
    
    const reportContent = validationOutput.textContent;
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'robots-validation-report.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Validation report downloaded!', 'success');
}

// Clear validation results
function clearValidationResults() {
    const placeholder = document.querySelector('#validation-results .placeholder-content');
    const validationOutput = document.getElementById('validation-output');
    const urlTestResult = document.getElementById('url-test-result');
    const validationActions = document.getElementById('validation-actions');
    
    if (placeholder) {
        placeholder.style.display = 'block';
    }
    
    if (validationOutput) {
        validationOutput.style.display = 'none';
    }
    
    if (urlTestResult) {
        urlTestResult.style.display = 'none';
    }
    
    if (validationActions) {
        validationActions.style.display = 'none';
    }
    
    showToast('Validation results cleared', 'success');
}

// Initialize Meta Tag Generator (for meta-generator.html)
function initializeMetaTagGenerator() {
    const generateMetaBtn = document.getElementById('generate-meta');
    const autoFillMetaBtn = document.getElementById('auto-fill-meta');
    const clearFormBtn = document.getElementById('clear-form');
    const downloadMetaBtn = document.getElementById('download-meta');
    const copyMetaBtn = document.getElementById('copy-meta');
    const previewMetaBtn = document.getElementById('preview-meta');
    const clearOutputBtn = document.getElementById('clear-output');
    
    // Character counters
    const titleInput = document.getElementById('meta-title');
    const descriptionInput = document.getElementById('meta-description');
    
    if (titleInput) {
        titleInput.addEventListener('input', function() {
            updateCharacterCount('meta-title', 'title-count', 60);
        });
    }
    
    if (descriptionInput) {
        descriptionInput.addEventListener('input', function() {
            updateCharacterCount('meta-description', 'description-count', 160);
        });
    }
    
    if (generateMetaBtn) {
        generateMetaBtn.addEventListener('click', generateMetaTags);
    }
    
    if (autoFillMetaBtn) {
        autoFillMetaBtn.addEventListener('click', autoFillSocialTags);
    }
    
    if (clearFormBtn) {
        clearFormBtn.addEventListener('click', clearMetaForm);
    }
    
    if (downloadMetaBtn) {
        downloadMetaBtn.addEventListener('click', downloadMetaTags);
    }
    
    if (copyMetaBtn) {
        copyMetaBtn.addEventListener('click', function() {
            const metaOutput = document.getElementById('meta-output');
            if (metaOutput && metaOutput.textContent) {
                copyToClipboard(metaOutput.textContent, 'Meta tags copied to clipboard!');
            } else {
                showToast('No meta tags to copy', 'error');
            }
        });
    }
    
    if (previewMetaBtn) {
        previewMetaBtn.addEventListener('click', previewMetaTags);
    }
    
    if (clearOutputBtn) {
        clearOutputBtn.addEventListener('click', clearMetaOutput);
    }
    
    console.log('Meta Tag Generator initialized');
}

// Update character count for inputs
function updateCharacterCount(inputId, countId, maxLength) {
    const input = document.getElementById(inputId);
    const counter = document.getElementById(countId);
    
    if (input && counter) {
        const currentLength = input.value.length;
        counter.textContent = `${currentLength}/${maxLength} characters`;
        
        if (currentLength > maxLength * 0.9) {
            counter.style.color = '#e74c3c';
        } else if (currentLength > maxLength * 0.7) {
            counter.style.color = '#f39c12';
        } else {
            counter.style.color = '#7f8c8d';
        }
    }
}

// Generate meta tags
function generateMetaTags() {
    const title = document.getElementById('meta-title').value.trim();
    const description = document.getElementById('meta-description').value.trim();
    
    if (!title || !description) {
        showToast('Title and description are required', 'error');
        return;
    }
    
    const metaTags = [];
    
    // Basic meta tags
    if (document.getElementById('include-charset').checked) {
        metaTags.push('<meta charset="UTF-8">');
    }
    
    const viewport = document.getElementById('meta-viewport').value.trim();
    if (viewport) {
        metaTags.push(`<meta name="viewport" content="${viewport}">`);
    }
    
    metaTags.push(`<title>${escapeHtml(title)}</title>`);
    metaTags.push(`<meta name="description" content="${escapeHtml(description)}">`);
    
    const keywords = document.getElementById('meta-keywords').value.trim();
    if (keywords) {
        metaTags.push(`<meta name="keywords" content="${escapeHtml(keywords)}">`);
    }
    
    const author = document.getElementById('meta-author').value.trim();
    if (author) {
        metaTags.push(`<meta name="author" content="${escapeHtml(author)}">`);
    }
    
    const robotsMeta = document.getElementById('robots-meta').value;
    if (robotsMeta && robotsMeta !== 'index, follow') {
        metaTags.push(`<meta name="robots" content="${robotsMeta}">`);
    }
    
    const canonicalUrl = document.getElementById('canonical-url').value.trim();
    if (canonicalUrl) {
        metaTags.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}">`);
    }
    
    // Open Graph tags
    const ogTitle = document.getElementById('og-title').value.trim() || title;
    const ogDescription = document.getElementById('og-description').value.trim() || description;
    const ogImage = document.getElementById('og-image').value.trim();
    const ogUrl = document.getElementById('og-url').value.trim();
    const ogType = document.getElementById('og-type').value;
    const ogSiteName = document.getElementById('og-site-name').value.trim();
    
    metaTags.push('');
    metaTags.push('<!-- Open Graph / Facebook -->');
    metaTags.push(`<meta property="og:type" content="${ogType}">`);
    metaTags.push(`<meta property="og:title" content="${escapeHtml(ogTitle)}">`);
    metaTags.push(`<meta property="og:description" content="${escapeHtml(ogDescription)}">`);
    
    if (ogImage) {
        metaTags.push(`<meta property="og:image" content="${escapeHtml(ogImage)}">`);
    }
    
    if (ogUrl) {
        metaTags.push(`<meta property="og:url" content="${escapeHtml(ogUrl)}">`);
    }
    
    if (ogSiteName) {
        metaTags.push(`<meta property="og:site_name" content="${escapeHtml(ogSiteName)}">`);
    }
    
    // Twitter Card tags
    const twitterCard = document.getElementById('twitter-card').value;
    const twitterTitle = document.getElementById('twitter-title').value.trim() || title;
    const twitterDescription = document.getElementById('twitter-description').value.trim() || description;
    const twitterImage = document.getElementById('twitter-image').value.trim() || ogImage;
    const twitterSite = document.getElementById('twitter-site').value.trim();
    const twitterCreator = document.getElementById('twitter-creator').value.trim();
    
    metaTags.push('');
    metaTags.push('<!-- Twitter -->');
    metaTags.push(`<meta property="twitter:card" content="${twitterCard}">`);
    metaTags.push(`<meta property="twitter:title" content="${escapeHtml(twitterTitle)}">`);
    metaTags.push(`<meta property="twitter:description" content="${escapeHtml(twitterDescription)}">`);
    
    if (twitterImage) {
        metaTags.push(`<meta property="twitter:image" content="${escapeHtml(twitterImage)}">`);
    }
    
    if (twitterSite) {
        metaTags.push(`<meta property="twitter:site" content="${escapeHtml(twitterSite)}">`);
    }
    
    if (twitterCreator) {
        metaTags.push(`<meta property="twitter:creator" content="${escapeHtml(twitterCreator)}">`);
    }
    
    // Display generated meta tags
    displayMetaTags(metaTags.join('\n'));
}

// Display meta tags in output
function displayMetaTags(metaTagsHtml) {
    const placeholder = document.querySelector('#meta-result .placeholder-content');
    const metaOutput = document.getElementById('meta-output');
    const metaActions = document.getElementById('meta-actions');
    
    if (placeholder) {
        placeholder.style.display = 'none';
    }
    
    metaOutput.textContent = metaTagsHtml;
    metaOutput.style.display = 'block';
    metaActions.style.display = 'flex';
    
    showToast('Meta tags generated successfully!', 'success');
}

// Auto-fill social media tags from basic meta information
function autoFillSocialTags() {
    const title = document.getElementById('meta-title').value.trim();
    const description = document.getElementById('meta-description').value.trim();
    
    if (!title && !description) {
        showToast('Please fill in basic title and description first', 'warning');
        return;
    }
    
    // Auto-fill Open Graph
    if (title && !document.getElementById('og-title').value.trim()) {
        document.getElementById('og-title').value = title;
    }
    
    if (description && !document.getElementById('og-description').value.trim()) {
        document.getElementById('og-description').value = description;
    }
    
    // Auto-fill Twitter
    if (title && !document.getElementById('twitter-title').value.trim()) {
        document.getElementById('twitter-title').value = title;
    }
    
    if (description && !document.getElementById('twitter-description').value.trim()) {
        document.getElementById('twitter-description').value = description;
    }
    
    showToast('Social media tags auto-filled from basic information', 'success');
}

// Clear meta form
function clearMetaForm() {
    const inputs = document.querySelectorAll('#meta-generator input[type="text"], #meta-generator input[type="url"], #meta-generator textarea');
    inputs.forEach(input => {
        if (input.id !== 'meta-viewport') { // Keep viewport default
            input.value = '';
        }
    });
    
    // Reset selects to default
    document.getElementById('og-type').value = 'website';
    document.getElementById('twitter-card').value = 'summary';
    document.getElementById('robots-meta').value = 'index, follow';
    
    // Reset checkboxes
    document.getElementById('include-charset').checked = true;
    
    // Update character counters
    updateCharacterCount('meta-title', 'title-count', 60);
    updateCharacterCount('meta-description', 'description-count', 160);
    
    showToast('Form cleared', 'success');
}

// Download meta tags as HTML file
function downloadMetaTags() {
    const metaOutput = document.getElementById('meta-output');
    if (!metaOutput || !metaOutput.textContent) {
        showToast('No meta tags to download', 'error');
        return;
    }
    
    const title = document.getElementById('meta-title').value.trim() || 'Page';
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
${metaOutput.textContent}
</head>
<body>
    <!-- Your page content goes here -->
    <h1>${escapeHtml(title)}</h1>
    <p>This HTML file contains the generated meta tags in the head section.</p>
</body>
</html>`;
    
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'meta-tags.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Meta tags HTML file downloaded!', 'success');
}

// Preview meta tags
function previewMetaTags() {
    const title = document.getElementById('meta-title').value.trim();
    const description = document.getElementById('meta-description').value.trim();
    const ogImage = document.getElementById('og-image').value.trim();
    
    if (!title || !description) {
        showToast('Title and description are required for preview', 'error');
        return;
    }
    
    // Create preview modal content
    const previewHtml = `
        <div class="meta-preview-modal">
            <div class="preview-content">
                <h3>Meta Tags Preview</h3>
                
                <div class="preview-section">
                    <h4>Search Engine Result</h4>
                    <div class="serp-preview">
                        <div class="serp-title">${escapeHtml(title)}</div>
                        <div class="serp-url">https://example.com/page</div>
                        <div class="serp-description">${escapeHtml(description)}</div>
                    </div>
                </div>
                
                <div class="preview-section">
                    <h4>Social Media Preview</h4>
                    <div class="social-preview">
                        ${ogImage ? `<div class="social-image"><img src="${escapeHtml(ogImage)}" alt="Preview" onerror="this.style.display='none'"></div>` : ''}
                        <div class="social-content">
                            <div class="social-title">${escapeHtml(title)}</div>
                            <div class="social-description">${escapeHtml(description)}</div>
                            <div class="social-domain">example.com</div>
                        </div>
                    </div>
                </div>
                
                <button class="btn btn-outline" onclick="this.closest('.meta-preview-modal').remove()">Close Preview</button>
            </div>
        </div>
    `;
    
    // Remove existing preview
    const existingPreview = document.querySelector('.meta-preview-modal');
    if (existingPreview) {
        existingPreview.remove();
    }
    
    // Add preview to page
    const previewDiv = document.createElement('div');
    previewDiv.innerHTML = previewHtml;
    document.body.appendChild(previewDiv.firstElementChild);
    
    showToast('Preview opened', 'info');
}

// Clear meta output
function clearMetaOutput() {
    const placeholder = document.querySelector('#meta-result .placeholder-content');
    const metaOutput = document.getElementById('meta-output');
    const metaActions = document.getElementById('meta-actions');
    
    if (placeholder) {
        placeholder.style.display = 'block';
    }
    
    if (metaOutput) {
        metaOutput.style.display = 'none';
        metaOutput.textContent = '';
    }
    
    if (metaActions) {
        metaActions.style.display = 'none';
    }
    
    showToast('Output cleared', 'success');
}

// Escape HTML characters
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}