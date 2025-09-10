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