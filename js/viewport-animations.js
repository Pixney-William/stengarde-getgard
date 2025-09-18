/**
 * Stengärde Getgård - Viewport Animations
 * Handles scroll-triggered animations using Intersection Observer
 */

const ViewportAnimations = {
  // Configuration
  config: {
    rootMargin: '-10% 0%', // Trigger when 10% into viewport
    threshold: 0.1,
    staggerDelay: 150, // Delay between staggered animations in ms
    animationDuration: 600 // Default animation duration in ms
  },

  // Intersection Observer instance
  observer: null,

  // Initialize viewport animations
  init() {
    this.createObserver();
    this.observeElements();
    this.injectAnimationCSS();

    console.log('Viewport animations initialized');
  },

  // Create Intersection Observer
  createObserver() {
    const options = {
      rootMargin: this.config.rootMargin,
      threshold: this.config.threshold
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement(entry.target);
          // Unobserve after animation for performance
          this.observer.unobserve(entry.target);
        }
      });
    }, options);
  },

  // Find and observe all animatable elements
  observeElements() {
    // Elements with data attribute
    const dataElements = document.querySelectorAll('[data-animate-in-view]');
    dataElements.forEach(el => this.prepareAndObserve(el));

    // Homepage cheese cards
    const cheeseCards = document.querySelectorAll('.c-homecheese');
    cheeseCards.forEach(el => this.prepareAndObserve(el, 'slideUp'));

    // About page icon list items
    const iconListItems = document.querySelectorAll('.c-iconlist__item');
    iconListItems.forEach(el => this.prepareAndObserve(el, 'slideUp'));

    // Recipe cards
    const recipeCards = document.querySelectorAll('.c-recipe-listing');
    recipeCards.forEach(el => this.prepareAndObserve(el, 'fadeIn'));

    // Product cards
    const productCards = document.querySelectorAll('.c-shop-listing');
    productCards.forEach(el => this.prepareAndObserve(el, 'slideUp'));

    // Awards and certifications
    const awards = document.querySelectorAll('.c-award, .c-iconlist');
    awards.forEach(el => this.prepareAndObserve(el, 'fadeIn'));

    // Form sections
    const formSections = document.querySelectorAll('.c-contactform, .c-contactmethod');
    formSections.forEach(el => this.prepareAndObserve(el, 'slideUp'));
  },

  // Prepare element for animation and add to observer
  prepareAndObserve(element, animationType = 'slideUp') {
    if (!element) return;

    // Add initial animation state
    element.classList.add('animate-on-scroll');
    element.dataset.animationType = animationType;

    // Apply initial styles based on animation type
    this.setInitialState(element, animationType);

    // Observe the element
    this.observer.observe(element);
  },

  // Set initial animation state
  setInitialState(element, animationType) {
    switch (animationType) {
      case 'slideUp':
        element.style.transform = 'translateY(50px)';
        element.style.opacity = '0';
        break;
      case 'slideLeft':
        element.style.transform = 'translateX(50px)';
        element.style.opacity = '0';
        break;
      case 'slideRight':
        element.style.transform = 'translateX(-50px)';
        element.style.opacity = '0';
        break;
      case 'fadeIn':
        element.style.opacity = '0';
        break;
      case 'scaleIn':
        element.style.transform = 'scale(0.8)';
        element.style.opacity = '0';
        break;
      default:
        element.style.transform = 'translateY(50px)';
        element.style.opacity = '0';
    }

    // Set transition property
    element.style.transition = `all ${this.config.animationDuration}ms ease-out`;
  },

  // Animate element when it enters viewport
  animateElement(element) {
    const animationType = element.dataset.animationType || 'slideUp';

    // Add in-viewport class
    element.classList.add('in-viewport');

    // Handle staggered animations for lists
    if (this.isListItem(element)) {
      this.handleStaggeredAnimation(element);
    } else {
      this.performAnimation(element, animationType);
    }
  },

  // Check if element is part of a list that should be staggered
  isListItem(element) {
    return element.classList.contains('c-iconlist__item') ||
           element.classList.contains('c-homecheese') ||
           element.classList.contains('c-recipe-listing') ||
           element.parentElement?.classList.contains('c-iconlist') ||
           element.parentElement?.classList.contains('row');
  },

  // Handle staggered animation for list items
  handleStaggeredAnimation(element) {
    const parent = element.parentElement;
    const siblings = Array.from(parent.children).filter(el =>
      el.classList.contains('animate-on-scroll')
    );

    const index = siblings.indexOf(element);
    const delay = index * this.config.staggerDelay;

    setTimeout(() => {
      const animationType = element.dataset.animationType || 'slideUp';
      this.performAnimation(element, animationType);
    }, delay);
  },

  // Perform the actual animation
  performAnimation(element, animationType) {
    switch (animationType) {
      case 'slideUp':
      case 'slideLeft':
      case 'slideRight':
        element.style.transform = 'translateY(0) translateX(0)';
        element.style.opacity = '1';
        break;
      case 'fadeIn':
        element.style.opacity = '1';
        break;
      case 'scaleIn':
        element.style.transform = 'scale(1)';
        element.style.opacity = '1';
        break;
      default:
        element.style.transform = 'translateY(0)';
        element.style.opacity = '1';
    }

    // Add completed class after animation
    setTimeout(() => {
      element.classList.add('animation-completed');
    }, this.config.animationDuration);
  },

  // Handle special cases for specific elements
  handleSpecialAnimations() {
    // Quote slider smiley blink
    const quoteslider = document.querySelector('.c-quoteslider');
    if (quoteslider) {
      this.observer.observe(quoteslider);
    }

    // Navbar reveal on scroll up
    this.handleNavbarAnimation();
  },

  // Handle navbar animation separately
  handleNavbarAnimation() {
    const navbar = document.querySelector('.o-navbar');
    if (!navbar) return;

    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling down - hide navbar
        navbar.style.transform = 'translateY(-100%)';
      } else {
        // Scrolling up - show navbar
        navbar.style.transform = 'translateY(0)';
      }

      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, { passive: true });
  },

  // Inject required CSS for animations
  injectAnimationCSS() {
    if (document.getElementById('viewport-animation-styles')) return;

    const style = document.createElement('style');
    style.id = 'viewport-animation-styles';
    style.textContent = `
      /* Viewport Animation Base Styles */
      .animate-on-scroll {
        will-change: transform, opacity;
      }

      .animate-on-scroll.in-viewport {
        /* Animation completed state handled by JS */
      }

      /* Icon list specific animations */
      .c-iconlist__item {
        transform: translateY(50px);
        opacity: 0;
        transition: all 600ms ease-out;
      }

      .c-iconlist__item:nth-child(1) {
        transition-delay: 0ms;
      }

      .c-iconlist__item:nth-child(2) {
        transition-delay: 150ms;
      }

      .c-iconlist__item:nth-child(3) {
        transition-delay: 300ms;
      }

      .c-iconlist__item.in-viewport {
        transform: translateY(0px);
        opacity: 1;
      }

      /* Cheese cards animation */
      .c-homecheese {
        transform: translateY(30px);
        opacity: 0;
        transition: all 500ms ease-out;
      }

      .c-homecheese.in-viewport {
        transform: translateY(0);
        opacity: 1;
      }

      /* Recipe cards animation */
      .c-recipe-listing {
        opacity: 0;
        transform: scale(0.95);
        transition: all 400ms ease-out;
      }

      .c-recipe-listing.in-viewport {
        opacity: 1;
        transform: scale(1);
      }

      /* Form sections animation */
      .c-contactform,
      .c-contactmethod {
        opacity: 0;
        transform: translateY(30px);
        transition: all 500ms ease-out;
      }

      .c-contactform.in-viewport,
      .c-contactmethod.in-viewport {
        opacity: 1;
        transform: translateY(0);
      }

      /* Awards animation */
      .c-award {
        opacity: 0;
        transform: scale(0.9);
        transition: all 400ms ease-out;
      }

      .c-award.in-viewport {
        opacity: 1;
        transform: scale(1);
      }

      /* Reduce motion for accessibility */
      @media (prefers-reduced-motion: reduce) {
        .animate-on-scroll {
          transition: none !important;
          transform: none !important;
          opacity: 1 !important;
        }
      }

      /* Performance optimizations */
      .animation-completed {
        will-change: auto;
      }
    `;

    document.head.appendChild(style);
  },

  // Manually trigger animation for specific element
  triggerAnimation(selector, animationType = 'slideUp') {
    const element = document.querySelector(selector);
    if (element) {
      this.setInitialState(element, animationType);
      setTimeout(() => {
        this.performAnimation(element, animationType);
      }, 100);
    }
  },

  // Reset animations (useful for development)
  resetAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => {
      el.classList.remove('in-viewport', 'animation-completed');
      const animationType = el.dataset.animationType || 'slideUp';
      this.setInitialState(el, animationType);
      this.observer.observe(el);
    });
  },

  // Cleanup
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => ViewportAnimations.init());
} else {
  ViewportAnimations.init();
}

// Export for external use
window.ViewportAnimations = ViewportAnimations;