# Stengärde Getgård - Static Site Replica

A pixel-perfect static HTML/CSS/JavaScript replica of the production website [https://stengardegetgard.com/](https://stengardegetgard.com/).

## 🎯 Project Overview

This is an exact static recreation of the Stengärde Getgård website, featuring:

- **Perfect visual replication** of the original PyroCMS-based site
- **Advanced animation system** with landing effects and scroll-triggered animations
- **Responsive design** that works across all devices
- **Performance optimized** static assets and animations

## ✨ Key Features

### 🎬 Animation Systems
- **Landing Animation**: Special dramatic header drop every 3rd visit
- **Navbar Behavior**: Smart show/hide on scroll with background transitions
- **Viewport Animations**: Scroll-triggered fade-ins and stagger effects
- **Mobile Menu**: 5-stage choreographed animation sequence

### 📱 Pages Included
- **Homepage** (`index.html`) - Full landing experience with quotes slider
- **Shop** (`handla/`) - Product listings with animations
- **Contact** (`kontakt.html`) - Contact form with validation
- **About** (`om-oss.html`) - Story page with scroll animations
- **Recipes** (`recept/`) - Recipe grid with hover effects
- **Product Pages** - Individual cheese product details

### 📧 Contact Form Integration
- **Email Backend** - PHP script for form submissions via Postmark
- **Multiple Implementations** - Standalone HTML, Vue.js component, or basic form
- **Production Ready** - Rate limiting, spam protection, and error handling
- **Easy Setup** - Works with Digital Ocean/Ploi hosting

### 🛠️ Technical Stack
- **Vanilla JavaScript** - Converted from original Vue.js
- **CSS3 Animations** - Hardware-accelerated transforms
- **Intersection Observer** - Efficient scroll animations
- **SVG Sprite System** - Optimized icon loading
- **Responsive Grid** - Bootstrap-based layout system

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone git@github.com:Pixney-William/stengarde-getgard.git
   cd stengarde-getgard
   ```

2. **Serve locally**
   ```bash
   # Using Python
   python3 -m http.server 8080

   # Using Node.js
   npx serve

   # Using PHP
   php -S localhost:8080
   ```

3. **Open in browser**
   ```
   http://localhost:8080
   ```

## 📁 Project Structure

```
stengarde-getgard/
├── index.html                 # Homepage with landing animation
├── kontakt.html              # Contact page
├── om-oss.html               # About page
├── handla/                   # Shop section
│   ├── index.html           # Shop listing
│   └── kallarlagrad-getost.html
├── recept/                   # Recipe section
│   └── index.html
├── css/                      # Stylesheets
│   ├── theme.css            # Main theme (53KB optimized)
│   ├── spacing-adjustments.css
│   ├── mobile-spacing-fixes.css
│   └── navbar-scroll-fix.css
├── js/                       # JavaScript modules
│   ├── app.js               # Main application logic
│   ├── viewport-animations.js
│   ├── landing-animation.js
│   └── swiper-config.js
├── images/                   # Optimized images
├── assets/                   # SVG sprites and icons
└── contact-form/             # Email functionality
    ├── contact.php          # Simple PHP backend
    ├── contact-improved.php # Advanced version with security
    ├── config.php           # Configuration management
    ├── contact-form.html    # Standalone HTML form
    ├── contact-vue-component.js # Vue.js component
    └── CONTACT-FORM-SETUP.md # Complete setup guide
```

## 📧 Contact Form Setup

For email functionality on your static site, this project includes a complete contact form solution:

### Quick Setup
1. **Configure Postmark**: Get your API key from your Postmark account
2. **Update `contact.php`**: Add your API key and email addresses
3. **Upload to server**: Place the PHP file in your website root
4. **Choose implementation**: Use standalone HTML or Vue.js component

### Available Options
- **Simple Setup** (`contact.php` + `contact-form.html`) - Works immediately with minimal setup
- **Advanced Setup** (`contact-improved.php` + `config.php`) - Includes rate limiting, logging, and enhanced security
- **Vue.js Integration** (`contact-vue-component.js`) - Drop-in replacement for existing Vue forms

📖 **Complete Guide**: See `CONTACT-FORM-SETUP.md` for detailed instructions, configuration options, and troubleshooting.

## 🧪 Testing & Debug Tools

- **Animation Test Suite** (`test-animations.html`) - Comprehensive testing
- **Debug Console** (`debug.html`) - Live JavaScript validation
- **Validation Script** (`validate-js.js`) - Automated checks

## 🎨 Animation Details

### Landing Animation
- Triggers every 3rd visit (localStorage tracking)
- Dramatic header drop from `-80vh` to `0vh`
- Smooth cubic-bezier transitions

### Navbar Behavior
- Hides on scroll down (after 100px)
- Shows on scroll up or near top
- White background after 76px scroll
- Smooth 0.3s transitions

### Viewport Animations
- Intersection Observer-based
- Staggered list animations (0.2s delays)
- Hardware-accelerated transforms
- Mobile-optimized timing

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1599px
- **Large Desktop**: ≥ 1600px

## 🌐 Browser Compatibility

- **Chrome/Chromium**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support

**Required Features:**
- IntersectionObserver
- CSS Transforms & Transitions
- ES6 Classes
- localStorage
- SVG support

## 🔧 Development

### CSS Architecture
- **BEM methodology** for component naming
- **Mobile-first** responsive design
- **CSS Custom Properties** for theming
- **Optimized animations** with `transform3d`

### JavaScript Architecture
- **Modular design** - separate files for different systems
- **ES6 Classes** for clean organization
- **Event delegation** for performance
- **Error handling** for graceful degradation

## 📊 Performance

- **JavaScript**: ~32KB total (4 modules)
- **CSS**: 53KB optimized theme
- **Images**: Compressed and optimized
- **Animations**: 60fps hardware-accelerated

## 🎯 Production Fidelity

This replica achieves **pixel-perfect accuracy** with the original site:

- ✅ Exact spacing and typography
- ✅ Identical animation timing
- ✅ Perfect color matching
- ✅ Responsive behavior match
- ✅ Complete functionality parity

## 📝 License

This is a replica of the original Stengärde Getgård website for demonstration purposes.

---

**Original Site**: [https://stengardegetgard.com/](https://stengardegetgard.com/)
**Built with**: Vanilla JavaScript, CSS3, and lots of attention to detail ✨