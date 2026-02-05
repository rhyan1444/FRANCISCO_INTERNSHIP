// Main JavaScript for Internship Blog Website

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
  initMobileMenu();
  initSmoothScroll();
  initCardAnimations();
});

/**
 * Initialize Mobile Menu Toggle
 */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger) {
    hamburger.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
      hamburger.classList.toggle('active');
      
      // Animate hamburger icon
      const span1 = hamburger.querySelector('span:nth-child(1)');
      const span2 = hamburger.querySelector('span:nth-child(2)');
      const span3 = hamburger.querySelector('span:nth-child(3)');

      if (hamburger.classList.contains('active')) {
        span1.style.transform = 'rotate(45deg) translate(8px, 8px)';
        span2.style.opacity = '0';
        span3.style.transform = 'rotate(-45deg) translate(7px, -7px)';
      } else {
        span1.style.transform = 'none';
        span2.style.opacity = '1';
        span3.style.transform = 'none';
      }
    });
  }

  // Close mobile menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (mobileMenu && hamburger) {
        mobileMenu.classList.add('hidden');
        hamburger.classList.remove('active');
        
        // Reset hamburger animation
        const span1 = hamburger.querySelector('span:nth-child(1)');
        const span2 = hamburger.querySelector('span:nth-child(2)');
        const span3 = hamburger.querySelector('span:nth-child(3)');
        
        span1.style.transform = 'none';
        span2.style.opacity = '1';
        span3.style.transform = 'none';
      }
    });
  });
}

/**
 * Smooth Scroll for anchor links
 */
function initSmoothScroll() {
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
}

/**
 * Add Animation to Cards on Scroll
 */
function initCardAnimations() {
  const cards = document.querySelectorAll('.card, .week-card, .gallery-item');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    cards.forEach(card => {
      observer.observe(card);
    });
  }
}

/**
 * Add animation styles dynamically
 */
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .hamburger span {
    transition: all 0.3s ease;
  }
`;
document.head.appendChild(style);

/**
 * Active Navigation Link
 */
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('text-blue-600', 'border-b-2', 'border-blue-600');
    } else {
      link.classList.remove('text-blue-600', 'border-b-2', 'border-blue-600');
    }
  });
}

// Call on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setActiveNavLink);
} else {
  setActiveNavLink();
}

/**
 * Lazy Load Images (optional enhancement)
 */
function initLazyLoading() {
  if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
}

// Initialize lazy loading
initLazyLoading();

/**
 * Scroll to Top Button (optional)
 */
function initScrollToTop() {
  const scrollButton = document.getElementById('scroll-to-top');
  
  if (!scrollButton) return;

  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      scrollButton.classList.remove('hidden');
    } else {
      scrollButton.classList.add('hidden');
    }
  });

  scrollButton.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

initScrollToTop();

/**
 * Form Validation (if forms are added)
 */
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return true;

  const inputs = form.querySelectorAll('input[required], textarea[required]');
  let isValid = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.classList.add('border-red-500');
      isValid = false;
    } else {
      input.classList.remove('border-red-500');
    }
  });

  return isValid;
}

// Export for use in other scripts
window.validateForm = validateForm;
