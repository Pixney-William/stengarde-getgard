/**
 * Stengärde Getgård - Swiper Configuration
 * Quote slider and other carousel configurations
 */

const SwiperConfig = {
  // Initialize all sliders
  init() {
    if (typeof Swiper === 'undefined') {
      console.warn('Swiper.js not loaded. Quote slider will not function.');
      return;
    }

    this.initQuoteSlider();
    this.initProductSlider();
    this.initRecipeSlider();
  },

  // Initialize quote/testimonial slider
  initQuoteSlider() {
    const container = document.querySelector('.c-quoteslider__container');
    if (!container) return;

    const swiperInstance = new Swiper(container, {
      loop: true,
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      pagination: {
        el: '.c-quoteslider__pagination',
        clickable: true,
        bulletClass: 'swiper-pagination-bullet',
        bulletActiveClass: 'swiper-pagination-bullet-active'
      },
      on: {
        init: function() {
          console.log('Quote slider initialized');
          SwiperConfig.setSmileyBlink();
        },
        slideChange: function() {
          // Make smiley blink on slide change
          SwiperConfig.triggerSmileyBlink();
        },
        transitionStart: function() {
          SwiperConfig.triggerSmileyBlink();
        }
      },
      // Accessibility
      a11y: {
        prevSlideMessage: 'Föregående citat',
        nextSlideMessage: 'Nästa citat',
        paginationBulletMessage: 'Gå till citat {{index}}'
      }
    });

    // Store reference for external access
    this.quoteSlider = swiperInstance;
  },

  // Initialize product slider (if needed)
  initProductSlider() {
    const container = document.querySelector('.c-product-slider__container');
    if (!container) return;

    new Swiper(container, {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: false,
      navigation: {
        nextEl: '.c-product-slider__next',
        prevEl: '.c-product-slider__prev',
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 30
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 40
        }
      }
    });
  },

  // Initialize recipe slider (if needed)
  initRecipeSlider() {
    const container = document.querySelector('.c-recipe-slider__container');
    if (!container) return;

    new Swiper(container, {
      slidesPerView: 1,
      spaceBetween: 15,
      centeredSlides: false,
      loop: false,
      pagination: {
        el: '.c-recipe-slider__pagination',
        clickable: true
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 20
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 25
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30
        }
      }
    });
  },

  // Set up smiley blink functionality
  setSmileyBlink() {
    const smiley = document.querySelector('.c-smiley');
    if (!smiley) return;

    // Add blink animation CSS if not present
    this.injectSmileyCSS();

    // Create smiley blink method
    smiley.blink = function() {
      this.classList.add('c-smiley--blink');
      setTimeout(() => {
        this.classList.remove('c-smiley--blink');
      }, 200);
    };
  },

  // Trigger smiley blink animation
  triggerSmileyBlink() {
    const smiley = document.querySelector('.c-smiley');
    if (smiley && smiley.blink) {
      smiley.blink();
    }
  },

  // Inject smiley blink CSS
  injectSmileyCSS() {
    if (document.getElementById('smiley-blink-styles')) return;

    const style = document.createElement('style');
    style.id = 'smiley-blink-styles';
    style.textContent = `
      .c-smiley {
        transition: transform 0.2s ease-in-out;
      }

      .c-smiley--blink {
        animation: smiley-blink 0.2s ease-in-out;
      }

      @keyframes smiley-blink {
        0%, 100% {
          transform: scaleY(1);
        }
        50% {
          transform: scaleY(0.8);
        }
      }

      /* Quote slider specific styles */
      .c-quoteslider__pagination {
        text-align: center;
        padding: 20px 0;
      }

      .swiper-pagination-bullet {
        background: rgba(0, 0, 0, 0.3);
        opacity: 1;
        margin: 0 5px;
        transition: all 0.3s ease;
      }

      .swiper-pagination-bullet-active {
        background: #d4a574; /* Stengarde color */
        transform: scale(1.2);
      }

      /* Smooth fade transitions */
      .swiper-fade .swiper-slide {
        pointer-events: none;
      }

      .swiper-fade .swiper-slide-active {
        pointer-events: auto;
      }
    `;

    document.head.appendChild(style);
  },

  // Pause all autoplay sliders
  pauseAllSliders() {
    if (this.quoteSlider && this.quoteSlider.autoplay) {
      this.quoteSlider.autoplay.stop();
    }
  },

  // Resume all autoplay sliders
  resumeAllSliders() {
    if (this.quoteSlider && this.quoteSlider.autoplay) {
      this.quoteSlider.autoplay.start();
    }
  },

  // Update slider heights (useful for responsive)
  updateSliderHeights() {
    if (this.quoteSlider) {
      this.quoteSlider.update();
    }
  },

  // Destroy all sliders
  destroySliders() {
    if (this.quoteSlider) {
      this.quoteSlider.destroy(true, true);
    }
  }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for Swiper to load if loaded async
    setTimeout(() => SwiperConfig.init(), 100);
  });
} else {
  setTimeout(() => SwiperConfig.init(), 100);
}

// Export for external use
window.SwiperConfig = SwiperConfig;