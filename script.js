// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  initScrollAnimations();
  initEnquiryForm();
  initContactForm();
  initGalleryFilters();
  initCounterAnimation();
});

// ===== Navbar Functionality =====
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const navbarToggle = document.querySelector('.navbar-toggle');
  const navbarMobile = document.querySelector('.navbar-mobile');
  
  // Scroll effect
  window.addEventListener('scroll', function() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
  
  // Mobile menu toggle
  if (navbarToggle && navbarMobile) {
    navbarToggle.addEventListener('click', function() {
      navbarMobile.classList.toggle('active');
      
      // Toggle icon
      const menuIcon = navbarToggle.querySelector('.menu-icon');
      const closeIcon = navbarToggle.querySelector('.close-icon');
      
      if (menuIcon && closeIcon) {
        menuIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
      }
    });
    
    // Close mobile menu when clicking a link
    const mobileLinks = navbarMobile.querySelectorAll('.nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', function() {
        navbarMobile.classList.remove('active');
      });
    });
  }
}

// ===== Scroll Animations with Intersection Observer =====
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-up, .slide-left, .slide-right, .scale-in');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  animatedElements.forEach(el => {
    observer.observe(el);
  });
}

// ===== Enquiry Form (Home Page) =====
function initEnquiryForm() {
  const enquiryForm = document.getElementById('enquiry-form');
  
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const childName = document.getElementById('child-name').value;
      const parentName = document.getElementById('parent-name').value;
      const age = document.getElementById('age').value;
      const program = document.getElementById('program').value;
      
      if (childName && parentName && age && program) {
        const message = `Hello, my name is ${parentName}. I would like to enquire about admission for my child ${childName}, who is ${age} years old, for the ${program} program. Kindly share details regarding the admission process, fee structure, and availability. Thank you.`;


        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${schoolInfo.whatsapp}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
      }
    });
    
    // Enable/disable submit button based on form validity
    const formInputs = enquiryForm.querySelectorAll('input, select');
    const submitBtn = enquiryForm.querySelector('button[type="submit"]');
    
    function checkFormValidity() {
      const childName = document.getElementById('child-name').value;
      const parentName = document.getElementById('parent-name').value;
      const age = document.getElementById('age').value;
      const program = document.getElementById('program').value;
      
      if (childName && parentName && age && program) {
        submitBtn.disabled = false;
      } else {
        submitBtn.disabled = true;
      }
    }
    
    formInputs.forEach(input => {
      input.addEventListener('input', checkFormValidity);
      input.addEventListener('change', checkFormValidity);
    });
  }
}

// ===== Contact Form =====
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const childName = document.getElementById('contact-child-name').value;
      const parentName = document.getElementById('contact-parent-name').value;
      const age = document.getElementById('contact-age').value;
      const program = document.getElementById('contact-program').value;
      const message = document.getElementById('contact-message').value;
      
      if (childName && parentName && age && program) {
        let whatsappMessage = `Hi, I am ${parentName}. My child ${childName} is ${age} years old. I want to know more about the ${program}.`;
        
        if (message) {
          whatsappMessage += ` Additional message: ${message}`;
        }
        
        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappUrl = `https://wa.me/${schoolInfo.whatsapp}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
      }
    });
    
    // Enable/disable submit button based on form validity
    const formInputs = contactForm.querySelectorAll('input, select');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    
    function checkContactFormValidity() {
      const childName = document.getElementById('contact-child-name').value;
      const parentName = document.getElementById('contact-parent-name').value;
      const age = document.getElementById('contact-age').value;
      const program = document.getElementById('contact-program').value;
      
      if (childName && parentName && age && program) {
        submitBtn.disabled = false;
      } else {
        submitBtn.disabled = true;
      }
    }
    
    formInputs.forEach(input => {
      input.addEventListener('input', checkContactFormValidity);
      input.addEventListener('change', checkContactFormValidity);
    });
  }
}

// ===== Gallery Filters =====
function initGalleryFilters() {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryGrid = document.querySelector('.gallery-grid');
  
  if (filterBtns.length > 0 && galleryGrid) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const category = this.dataset.category;
        
        // Filter images
        const filteredImages = category === 'All' 
          ? galleryImages 
          : galleryImages.filter(img => img.category === category);
        
        // Render filtered gallery
        renderGallery(filteredImages);
      });
    });
  }
}

function renderGallery(images) {
  const galleryGrid = document.querySelector('.gallery-grid');
  
  if (galleryGrid) {
    galleryGrid.innerHTML = images.map((image, index) => `
      <div class="gallery-item scale-in visible" style="transition-delay: ${index * 50}ms;">
        <img src="${image.src}" alt="${image.alt}">
        <div class="gallery-item-overlay"></div>
        <div class="gallery-item-content">
          <span class="gallery-item-badge">${image.category}</span>
          <p class="gallery-item-title">${image.alt}</p>
        </div>
        <div class="gallery-item-emoji">${image.emoji}</div>
      </div>
    `).join('');
  }
}

// ===== Counter Animation =====
function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-value');
  
  if (counters.length === 0) return;
  
  const observerOptions = {
    threshold: 0.5
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseFloat(counter.dataset.target);
        const suffix = counter.dataset.suffix || '';
        const isDecimal = target % 1 !== 0;
        
        animateCounter(counter, target, suffix, isDecimal);
        observer.unobserve(counter);
      }
    });
  }, observerOptions);
  
  counters.forEach(counter => {
    observer.observe(counter);
  });
}

function animateCounter(element, target, suffix, isDecimal) {
  const duration = 2000;
  const start = 0;
  const startTime = performance.now();
  
  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out cubic
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = start + (target - start) * easeOut;
    
    if (isDecimal) {
      element.textContent = current.toFixed(1) + suffix;
    } else {
      element.textContent = Math.floor(current) + suffix;
    }
    
    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }
  
  requestAnimationFrame(updateCounter);
}

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    
    if (href !== '#') {
      e.preventDefault();
      
      const target = document.querySelector(href);
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// ===== Helper Functions =====

// Generate star rating HTML
function generateStars(rating) {
  let stars = '';
  for (let i = 0; i < rating; i++) {
    stars += `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    `;
  }
  return stars;
}

// Dynamic content loading for pages
function loadPrograms() {
  const programsGrid = document.querySelector('.programs-grid');
  
  if (programsGrid && typeof programs !== 'undefined') {
    programsGrid.innerHTML = programs.slice(0, 3).map((program, index) => `
      <div class="glass-card program-card fade-up delay-${(index + 1) * 100}">
        <div class="program-icon ${program.gradient}">${program.icon}</div>
        <h3>${program.name}</h3>
        <p class="age">Age: ${program.ageGroup}</p>
        <p>${program.description}</p>
        <ul class="program-features">
          ${program.features.slice(0, 3).map(feature => `<li>${feature}</li>`).join('')}
        </ul>
        <a href="programs.html" class="program-link">
          Learn More 
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a>
      </div>
    `).join('');
    
    // Re-init scroll animations
    initScrollAnimations();
  }
}

function loadReviews() {
  const reviewsGrid = document.querySelector('.reviews-grid');
  
  if (reviewsGrid && typeof reviews !== 'undefined') {
    reviewsGrid.innerHTML = reviews.map((review, index) => `
      <div class="glass-card review-card ${index % 2 === 0 ? 'slide-left' : 'slide-right'} delay-${(index + 1) * 100}">
        <svg class="review-quote" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21c0 1 0 1 1 1zm15 0c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"></path>
        </svg>
        <div class="review-stars">${generateStars(review.rating)}</div>
        <p class="review-text">"${review.text}"</p>
        <div class="review-author">
          <div class="review-avatar">${review.avatar}</div>
          <div>
            <p class="review-author-name">${review.name}</p>
            <p class="review-author-role">Parent</p>
          </div>
        </div>
      </div>
    `).join('');
    
    // Re-init scroll animations
    initScrollAnimations();
  }
}

function loadWhyChooseUs() {
  const whyGrid = document.querySelector('.why-choose-grid');
  
  if (whyGrid && typeof whyChooseUs !== 'undefined') {
    const gradients = [
      'bg-gradient-sunshine',
      'bg-gradient-sky',
      'bg-gradient-nature',
      'bg-gradient-warm',
      'bg-lavender',
      'bg-gradient-sky'
    ];
    
    whyGrid.innerHTML = whyChooseUs.map((item, index) => `
      <div class="glass-card why-card scale-in delay-${(index + 1) * 100}">
        <div class="why-card-inner">
          <div class="why-icon ${gradients[index]}">${item.icon}</div>
          <div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
        </div>
      </div>
    `).join('');
    
    // Re-init scroll animations
    initScrollAnimations();
  }
}

// Initialize dynamic content on page load
document.addEventListener('DOMContentLoaded', function() {
  loadPrograms();
  loadReviews();
  loadWhyChooseUs();
});
