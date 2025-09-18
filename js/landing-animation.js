/**
 * Stengärde Getgård - Homepage Landing Animation
 * Sophisticated entrance animation for homepage visits
 */

const LandingAnimation = {
  // Configuration
  config: {
    specialAnimationFrequency: 3, // Every 3rd visit
    storageKey: 'stengardeVisitCount',
    homePageId: 'home', // Identifier for homepage
    transitionDuration: 500,
    animationDelays: {
      headerDrop: 50,
      sectionsShow: 600,
      sectionsFadeIn: 800
    }
  },

  // Initialize landing animation
  init() {
    if (!this.isHomepage()) return;

    window.addEventListener('load', () => {
      this.handleVisit();
    });

    window.addEventListener('resize', () => {
      this.handleResize();
    });
  },

  // Check if current page is homepage
  isHomepage() {
    const body = document.body;
    const pageId = body.dataset.pageId || body.className;

    // Check various ways to identify homepage
    return (
      pageId === this.config.homePageId ||
      pageId === '11' || // Original PyroCMS page ID
      window.location.pathname === '/' ||
      body.classList.contains('home') ||
      document.querySelector('.o-homeheader')
    );
  },

  // Handle page visit and determine animation type
  handleVisit() {
    let visitCount = this.getVisitCount();
    this.incrementVisitCount();

    const shouldShowSpecialAnimation = (visitCount % this.config.specialAnimationFrequency === 0);

    if (shouldShowSpecialAnimation) {
      this.performSpecialLandingAnimation();
    } else {
      this.performSimpleFadeIn();
    }
  },

  // Get visit count from localStorage
  getVisitCount() {
    const stored = localStorage.getItem(this.config.storageKey);
    return stored ? parseInt(stored, 10) : 0;
  },

  // Increment visit count in localStorage
  incrementVisitCount() {
    const current = this.getVisitCount();
    localStorage.setItem(this.config.storageKey, String(current + 1));
  },

  // Perform special dramatic landing animation (every 3rd visit)
  performSpecialLandingAnimation() {
    const homeHeader = document.querySelector('.c-homeheader');
    const homeHeaderContainer = document.querySelector('.o-homeheader');
    const homepageSections = this.getHomepageSections();
    const desktopNavBar = document.querySelector('.o-navbar');

    if (!homeHeaderContainer) {
      this.performSimpleFadeIn();
      return;
    }

    // Calculate initial content height
    const homeHeaderInnerContentHeight = homeHeaderContainer.clientHeight;

    // Hide all sections initially
    homepageSections.forEach(element => {
      element.style.opacity = '0';
      element.style.display = 'none';
      element.style.transition = `all ${this.config.transitionDuration}ms ease-in-out`;
    });

    // Hide navbar on desktop during animation
    if (window.innerWidth > 1200 && desktopNavBar) {
      desktopNavBar.style.display = 'none';
    }

    // Set up dramatic header positioning
    homeHeaderContainer.style.height = '101vh';
    homeHeaderContainer.style.top = '-80vh'; // Start above viewport
    homeHeaderContainer.style.opacity = '1';
    homeHeaderContainer.style.display = 'block';
    document.body.style.opacity = '1';

    // Set max height responsively
    this.setResponsiveMaxHeight(homeHeaderContainer, homeHeader);

    // Start the animation sequence
    setTimeout(() => {
      // Dramatic drop-down effect
      homeHeaderContainer.style.top = '0vh';
    }, this.config.animationDelays.headerDrop);

    setTimeout(() => {
      // Show sections (but keep them invisible)
      homepageSections.forEach(element => {
        element.style.display = 'block';
      });

      // Show navbar again on desktop
      if (window.innerWidth > 1199 && desktopNavBar) {
        desktopNavBar.style.display = 'block';
      }
    }, this.config.animationDelays.sectionsShow);

    setTimeout(() => {
      // Fade in all sections
      homepageSections.forEach(element => {
        element.style.opacity = '1';
      });
    }, this.config.animationDelays.sectionsFadeIn);
  },

  // Perform simple fade-in animation (regular visits)
  performSimpleFadeIn() {
    document.body.style.opacity = '1';

    // Optional: Add subtle entrance for sections
    const sections = this.getHomepageSections();
    sections.forEach((element, index) => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(20px)';
      element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';

      setTimeout(() => {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }, index * 100);
    });
  },

  // Get all homepage sections for animation
  getHomepageSections() {
    const selectors = [
      '.o-homeheader',
      '.o-homeintro',
      '.o-homecheesesecret',
      '.o-homecheese',
      '.o-homerecipe',
      '.o-quoteslider',
      '.o-homecalendar',
      '.o-footer',
      '.c-homeheader__title',
      '.c-homeheader__imageWrapper',
      '.c-homeheader__linkwrapper'
    ];

    const elements = [];
    selectors.forEach(selector => {
      const found = document.querySelectorAll(selector);
      found.forEach(el => elements.push(el));
    });

    return elements;
  },

  // Set responsive max height for header container
  setResponsiveMaxHeight(homeHeaderContainer, homeHeader) {
    if (!homeHeader) return;

    let padding = this.calculateResponsivePadding();
    const contentHeight = homeHeader.clientHeight + padding;
    homeHeaderContainer.style.maxHeight = `${contentHeight}px`;
  },

  // Calculate responsive padding based on screen width
  calculateResponsivePadding() {
    const width = window.innerWidth;

    if (width >= 1600) return 374;
    if (width >= 1200) return 288;
    if (width >= 992) return 256;
    if (width >= 768) return 256;
    if (width > 300) return 128; // 8 * 16

    return 0;
  },

  // Handle window resize during animation
  handleResize() {
    const homeHeader = document.querySelector('.c-homeheader');
    const homeHeaderContainer = document.querySelector('.o-homeheader');

    if (!homeHeaderContainer || !homeHeader) return;

    // Reset max height and recalculate
    homeHeaderContainer.style.maxHeight = 'none';

    // Recalculate responsive max height
    setTimeout(() => {
      this.setResponsiveMaxHeight(homeHeaderContainer, homeHeader);
    }, 100);
  },

  // Add CSS for animation classes if not already present
  injectAnimationCSS() {
    if (document.getElementById('landing-animation-styles')) return;

    const style = document.createElement('style');
    style.id = 'landing-animation-styles';
    style.textContent = `
      /* Landing Animation Styles */
      .o-homeheader {
        transition: top 0.5s ease-in-out, height 0.3s ease-out;
      }

      .landing-fade-in {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
      }

      .landing-fade-in.visible {
        opacity: 1;
        transform: translateY(0);
      }

      /* Responsive header adjustments */
      @media (max-width: 1199px) {
        .o-homeheader {
          max-height: none !important;
        }
      }
    `;

    document.head.appendChild(style);
  },

  // Debug information (development only)
  debug() {
    console.log('Landing Animation Debug:', {
      isHomepage: this.isHomepage(),
      visitCount: this.getVisitCount(),
      nextSpecialAnimation: this.config.specialAnimationFrequency - (this.getVisitCount() % this.config.specialAnimationFrequency),
      homeHeaderFound: !!document.querySelector('.o-homeheader'),
      sections: this.getHomepageSections().length
    });
  }
};

// Initialize landing animation
LandingAnimation.injectAnimationCSS();
LandingAnimation.init();

// Export for debugging
window.LandingAnimation = LandingAnimation;