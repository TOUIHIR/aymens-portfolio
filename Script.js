
/* ============================================
   PORTFOLIO — MODERN INTERACTIONS & UTILITIES
   ============================================ */

/* ============================================
   PORTFOLIO — MODERN INTERACTIONS & UTILITIES
   ============================================ */

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const siteNav = document.getElementById('siteNav');
  
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      siteNav.classList.toggle('active');
      mobileMenuBtn.classList.toggle('active');
    });
    
    // Close menu when a link is clicked
    const navLinks = siteNav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        siteNav.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
      });
    });
  }

  // Smooth scroll behavior and parallax effect
  document.addEventListener('DOMContentLoaded', function() {
    // Active link highlighting
    const links = document.querySelectorAll('.nav-list a');
    const sections = document.querySelectorAll('main section');

    window.addEventListener('scroll', () => {
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });

      links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
          link.classList.add('active');
        }
      });

      // Parallax effect for hero section
      const hero = document.querySelector('.hero');
      if (hero) {
        const heroOffset = hero.offsetTop;
        const distance = window.pageYOffset - heroOffset;
        if (distance > -window.innerHeight) {
          hero.style.opacity = 1 - distance / (window.innerHeight * 0.5);
        }
      }

      // Parallax for background
      const body = document.body;
      const scrolled = window.pageYOffset;
      if (body.style.backgroundImage) {
        body.style.backgroundPosition = `center ${scrolled * 0.5}px`;
      }
    });
  });

  // Form submission handling
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      // The form will submit normally with mailto: action
      console.log('Form submitted');
    });
  }

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0) scale(1)';
      }
    });
  }, observerOptions);

  // Observe cards for fade-in animation
  const cards = document.querySelectorAll('.skill-card, .project-card');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px) scale(0.95)';
    card.style.transition = `all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.1}s`;
    observer.observe(card);
  });

  // Add scroll animation class
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.site-header');
    if (window.pageYOffset > 10) {
      header.style.boxShadow = '0 12px 40px rgba(0, 102, 255, 0.4)';
    } else {
      header.style.boxShadow = '0 8px 32px rgba(0, 102, 255, 0.3)';
    }
  });
});

// Utility: Close menu when clicking outside (if sidebar exists)
document.addEventListener('click', function(event) {
  const nav = document.querySelector('nav');
  if (nav && !event.target.closest('nav') && !event.target.closest('.mobile-menu-btn')) {
    nav.classList.remove('active');
  }
});
