/**
 * Stengärde Getgård - Main Application JavaScript
 * Converted from Vue.js to Vanilla JavaScript
 */

// Main application state
const StengardeApp = {
  // State
  state: {
    overlay: null,
    mobileMenu: null,
    mobileMenuInner: null,
    content: null,
    navbar: null,
    prevScrollPos: window.pageYOffset
  },

  // Initialize application
  init() {
    this.initDOMElements();
    this.initScrollBehavior();
    this.initMobileMenu();
    this.initViewportAnimations();
    this.initQuoteSlider();

    // Set initial body opacity
    document.body.style.opacity = '1';

    console.log('Stengärde Getgård app initialized');
  },

  // Initialize DOM element references
  initDOMElements() {
    this.state.mobileMenu = document.getElementById('o-mobile-menu');
    this.state.mobileMenuInner = document.getElementById('o-mobile-menu-inner');
    this.state.overlay = document.getElementById('overlay');
    this.state.content = document.getElementById('content');
    this.state.navbar = document.getElementById('navbar');
  },

  // Initialize navbar scroll behavior
  initScrollBehavior() {
    const navbar = this.state.navbar;
    if (!navbar) return;

    // Ensure navbar is visible initially and body can scroll
    document.body.style.overflowY = 'auto';
    navbar.style.top = '0';

    // Set initial navbar state based on scroll position
    const currentScrollPos = window.pageYOffset;
    if (currentScrollPos > 76) {
      navbar.classList.add('o-navbar--white-bg');
    }

    window.addEventListener('scroll', () => {
      const currentScrollPos = window.pageYOffset;

      // Show/hide navbar based on scroll direction
      if (this.state.prevScrollPos > currentScrollPos || currentScrollPos < 10) {
        // Scrolling UP or near top - show navbar
        navbar.style.top = '0';
      } else if (currentScrollPos > 100) {
        // Scrolling DOWN and past initial threshold - hide navbar
        navbar.style.top = '-130px';
      }

      // Handle background color
      if (currentScrollPos > 76) {
        navbar.classList.add('o-navbar--white-bg');
        navbar.classList.remove('o-navbar--shadow');
      } else {
        navbar.classList.remove('o-navbar--white-bg');
        navbar.classList.add('o-navbar--shadow');
      }

      this.state.prevScrollPos = currentScrollPos;
    });
  },

  // Initialize mobile menu functionality
  initMobileMenu() {
    const mobileToggler = document.getElementById('mobileToggler');

    if (!mobileToggler) return;

    mobileToggler.addEventListener('click', () => {
      if (document.body.classList.contains('mobile-menu-is-open')) {
        this.hideMobileMenu();
      } else {
        this.showMobileMenu();
      }
    });
  },

  // Show mobile menu with choreographed animation
  showMobileMenu() {
    const htmlElement = document.documentElement;
    htmlElement.style.overflow = 'hidden';

    const mobileButton = document.getElementById('mobileToggler');
    if (mobileButton) {
      mobileButton.classList.add('is-active');
    }

    if (this.state.overlay) {
      this.state.overlay.classList.add('move-down');
    }

    if (this.state.content) {
      this.state.content.classList.add('move-down');
    }

    setTimeout(() => {
      if (this.state.mobileMenu) {
        this.state.mobileMenu.classList.add('move-down');
      }
    }, 100);

    setTimeout(() => {
      if (this.state.mobileMenuInner) {
        this.state.mobileMenuInner.classList.add('fade-in');
      }
      document.body.classList.add('mobile-menu-is-open');
    }, 850);
  },

  // Hide mobile menu with reverse animation
  hideMobileMenu() {
    const mobileButton = document.getElementById('mobileToggler');

    if (this.state.mobileMenu) {
      this.state.mobileMenu.classList.remove('move-down');
    }

    if (this.state.mobileMenuInner) {
      this.state.mobileMenuInner.classList.remove('fade-in');
    }

    setTimeout(() => {
      if (this.state.overlay) {
        this.state.overlay.classList.remove('move-down');
      }

      if (this.state.content) {
        this.state.content.classList.remove('move-down');
      }

      if (mobileButton) {
        mobileButton.classList.remove('is-active');
      }

      document.body.classList.remove('mobile-menu-is-open');

      const htmlElement = document.documentElement;
      htmlElement.style.overflow = 'scroll';
    }, 300);
  },

  // Initialize viewport animations using Intersection Observer
  initViewportAnimations() {
    const observerOptions = {
      rootMargin: '-10% 0%',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-viewport');
          // Only observe once for performance
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all elements that should animate on scroll
    const animatedElements = document.querySelectorAll('[data-animate-in-view]');
    animatedElements.forEach(el => observer.observe(el));
  },

  // Initialize quote slider (placeholder for Swiper.js)
  initQuoteSlider() {
    // This will be initialized separately if Swiper.js is loaded
    if (typeof Swiper !== 'undefined') {
      this.initSwiperSlider();
    }
  },

  // Initialize Swiper slider
  initSwiperSlider() {
    const swiperContainer = document.querySelector('.c-quoteslider__container');
    if (!swiperContainer) return;

    new Swiper(swiperContainer, {
      loop: true,
      effect: 'fade',
      autoplay: {
        delay: 3000
      },
      pagination: {
        el: '.c-quoteslider__pagination',
        clickable: true
      },
      on: {
        transitionStart: () => {
          // Make smiley blink during transitions
          const smiley = document.querySelector('.c-smiley');
          if (smiley) {
            smiley.classList.add('blink');
            setTimeout(() => {
              smiley.classList.remove('blink');
            }, 200);
          }
        }
      }
    });
  },

  // Smooth scroll to anchor links
  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));

        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  },

  // Initialize form validation (for contact forms)
  initFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');

    forms.forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.validateForm(form);
      });
    });
  },

  // Basic form validation
  validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
      const value = input.value.trim();

      if (!value) {
        this.showFieldError(input, 'Detta fält är obligatoriskt');
        isValid = false;
      } else if (input.type === 'email' && !this.isValidEmail(value)) {
        this.showFieldError(input, 'Ange en giltig e-postadress');
        isValid = false;
      } else {
        this.clearFieldError(input);
      }
    });

    if (isValid) {
      this.submitForm(form);
    }
  },

  // Validate email format
  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  // Show field validation error
  showFieldError(input, message) {
    this.clearFieldError(input);

    const errorEl = document.createElement('span');
    errorEl.className = 'field-error';
    errorEl.textContent = message;

    input.parentNode.appendChild(errorEl);
    input.classList.add('field-invalid');
  },

  // Clear field validation error
  clearFieldError(input) {
    const errorEl = input.parentNode.querySelector('.field-error');
    if (errorEl) {
      errorEl.remove();
    }
    input.classList.remove('field-invalid');
  },

  // Submit form (placeholder for actual submission)
  submitForm(form) {
    // In a real application, this would send data to server
    this.showToast('Tack! Ditt meddelande är mottaget och vi återkommer snarast till dig!', 'success');
    form.reset();
  },

  // Show toast notification
  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;

    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('toast--show');
    });

    // Remove after 5 seconds
    setTimeout(() => {
      toast.classList.remove('toast--show');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 5000);
  }
};

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => StengardeApp.init());
} else {
  StengardeApp.init();
}

// Export for potential use in other scripts
window.StengardeApp = StengardeApp;