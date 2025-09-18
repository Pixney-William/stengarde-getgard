// JavaScript Validation Script for Stengärde Getgård
// This script validates all JavaScript functions and animation systems

console.log('🧪 Starting JavaScript validation...');

// Test 1: Validate app.js functionality
function validateAppJs() {
    console.log('\n📋 Testing app.js functionality...');

    try {
        // Check if the main app structure exists
        if (typeof window.StengardeApp !== 'undefined') {
            console.log('✅ StengardeApp class is defined');

            // Test initialization
            const app = new window.StengardeApp();
            console.log('✅ StengardeApp can be instantiated');

            // Test essential methods
            const methods = ['initializeNavigation', 'initializeMobileMenu', 'initializeFormValidation'];
            methods.forEach(method => {
                if (typeof app[method] === 'function') {
                    console.log(`✅ Method ${method} exists`);
                } else {
                    console.log(`❌ Method ${method} is missing`);
                }
            });

        } else {
            console.log('❌ StengardeApp class not found');
        }
    } catch (error) {
        console.log(`❌ Error testing app.js: ${error.message}`);
    }
}

// Test 2: Validate viewport animations
function validateViewportAnimations() {
    console.log('\n🎬 Testing viewport animations...');

    try {
        // Check for Intersection Observer support
        if ('IntersectionObserver' in window) {
            console.log('✅ IntersectionObserver is supported');

            // Test creating viewport animation instance
            if (typeof window.ViewportAnimations !== 'undefined') {
                console.log('✅ ViewportAnimations class is defined');

                const animations = new window.ViewportAnimations();
                console.log('✅ ViewportAnimations can be instantiated');

                // Test for essential methods
                const methods = ['init', 'animateElement', 'setupListAnimation'];
                methods.forEach(method => {
                    if (typeof animations[method] === 'function') {
                        console.log(`✅ Method ${method} exists`);
                    } else {
                        console.log(`❌ Method ${method} is missing`);
                    }
                });

            } else {
                console.log('❌ ViewportAnimations class not found');
            }
        } else {
            console.log('❌ IntersectionObserver not supported');
        }
    } catch (error) {
        console.log(`❌ Error testing viewport animations: ${error.message}`);
    }
}

// Test 3: Validate landing animation
function validateLandingAnimation() {
    console.log('\n🚀 Testing landing animation...');

    try {
        if (typeof window.LandingAnimation !== 'undefined') {
            console.log('✅ LandingAnimation class is defined');

            const landing = new window.LandingAnimation();
            console.log('✅ LandingAnimation can be instantiated');

            // Test localStorage functionality
            try {
                localStorage.setItem('sg_test', 'test');
                localStorage.removeItem('sg_test');
                console.log('✅ localStorage is available for visit counting');
            } catch (e) {
                console.log('❌ localStorage not available');
            }

            // Test essential methods
            const methods = ['init', 'shouldPerformSpecialAnimation', 'performSpecialLandingAnimation'];
            methods.forEach(method => {
                if (typeof landing[method] === 'function') {
                    console.log(`✅ Method ${method} exists`);
                } else {
                    console.log(`❌ Method ${method} is missing`);
                }
            });

        } else {
            console.log('❌ LandingAnimation class not found');
        }
    } catch (error) {
        console.log(`❌ Error testing landing animation: ${error.message}`);
    }
}

// Test 4: Validate mobile menu
function validateMobileMenu() {
    console.log('\n📱 Testing mobile menu...');

    try {
        if (typeof window.MobileMenu !== 'undefined') {
            console.log('✅ MobileMenu class is defined');

            // Test essential methods
            const methods = ['init', 'toggle', 'open', 'close'];
            const dummyElements = {
                toggler: document.createElement('button'),
                menu: document.createElement('div'),
                overlay: document.createElement('div')
            };

            const menu = new window.MobileMenu(dummyElements);
            console.log('✅ MobileMenu can be instantiated');

            methods.forEach(method => {
                if (typeof menu[method] === 'function') {
                    console.log(`✅ Method ${method} exists`);
                } else {
                    console.log(`❌ Method ${method} is missing`);
                }
            });

        } else {
            console.log('❌ MobileMenu class not found');
        }
    } catch (error) {
        console.log(`❌ Error testing mobile menu: ${error.message}`);
    }
}

// Test 5: Validate CSS animations support
function validateCSSSupport() {
    console.log('\n🎨 Testing CSS animation support...');

    const testElement = document.createElement('div');
    document.body.appendChild(testElement);

    const features = [
        ['transform', 'translateX(100px)'],
        ['transition', 'all 0.3s ease'],
        ['animation', 'none'],
        ['opacity', '0.5']
    ];

    features.forEach(([property, value]) => {
        try {
            testElement.style[property] = value;
            if (testElement.style[property]) {
                console.log(`✅ CSS ${property} is supported`);
            } else {
                console.log(`❌ CSS ${property} not supported`);
            }
        } catch (error) {
            console.log(`❌ Error testing CSS ${property}: ${error.message}`);
        }
    });

    document.body.removeChild(testElement);
}

// Test 6: Validate form validation
function validateFormValidation() {
    console.log('\n📝 Testing form validation...');

    // Create a test form
    const form = document.createElement('form');
    form.setAttribute('data-validate', '');

    const input = document.createElement('input');
    input.type = 'email';
    input.required = true;
    input.name = 'test-email';
    form.appendChild(input);

    document.body.appendChild(form);

    // Test HTML5 validation support
    if (typeof input.checkValidity === 'function') {
        console.log('✅ HTML5 form validation is supported');

        // Test invalid input
        input.value = 'invalid-email';
        if (!input.checkValidity()) {
            console.log('✅ Email validation works correctly');
        } else {
            console.log('❌ Email validation not working');
        }

        // Test valid input
        input.value = 'test@example.com';
        if (input.checkValidity()) {
            console.log('✅ Valid email passes validation');
        } else {
            console.log('❌ Valid email fails validation');
        }
    } else {
        console.log('❌ HTML5 form validation not supported');
    }

    document.body.removeChild(form);
}

// Test 7: Test performance and timing
function validatePerformance() {
    console.log('\n⚡ Testing performance features...');

    // Test requestAnimationFrame
    if ('requestAnimationFrame' in window) {
        console.log('✅ requestAnimationFrame is available');

        // Test performance timing
        const start = performance.now();
        requestAnimationFrame(() => {
            const end = performance.now();
            console.log(`✅ Animation frame timing: ${(end - start).toFixed(2)}ms`);
        });
    } else {
        console.log('❌ requestAnimationFrame not available');
    }

    // Test performance.now()
    if ('performance' in window && 'now' in performance) {
        console.log('✅ High-resolution timing available');
    } else {
        console.log('❌ High-resolution timing not available');
    }
}

// Test 8: Test SVG functionality
function validateSVG() {
    console.log('\n🖼️ Testing SVG functionality...');

    // Test SVG namespace support
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    if (svg.namespaceURI === 'http://www.w3.org/2000/svg') {
        console.log('✅ SVG namespace support is available');

        // Test SVG use element
        const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        use.setAttributeNS('http://www.w3.org/1999/xlink', 'href', '#test');
        svg.appendChild(use);

        if (use.href && use.href.baseVal) {
            console.log('✅ SVG use element with xlink:href works');
        } else {
            console.log('❌ SVG use element functionality limited');
        }
    } else {
        console.log('❌ SVG not properly supported');
    }
}

// Main validation function
function runAllValidations() {
    console.log('🔍 Running comprehensive JavaScript validation suite...\n');

    const validations = [
        validateAppJs,
        validateViewportAnimations,
        validateLandingAnimation,
        validateMobileMenu,
        validateCSSSupport,
        validateFormValidation,
        validatePerformance,
        validateSVG
    ];

    validations.forEach((validation, index) => {
        try {
            validation();
        } catch (error) {
            console.log(`❌ Validation ${index + 1} failed: ${error.message}`);
        }
    });

    console.log('\n✨ JavaScript validation complete!');
}

// Browser information
function displayBrowserInfo() {
    console.log('\n🌐 Browser Information:');
    console.log(`User Agent: ${navigator.userAgent}`);
    console.log(`Viewport: ${window.innerWidth}x${window.innerHeight}`);
    console.log(`Device Pixel Ratio: ${window.devicePixelRatio}`);
    console.log(`Touch Support: ${'ontouchstart' in window ? 'Yes' : 'No'}`);
    console.log(`Cookies Enabled: ${navigator.cookieEnabled ? 'Yes' : 'No'}`);
}

// Export for browser use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        runAllValidations,
        validateAppJs,
        validateViewportAnimations,
        validateLandingAnimation,
        validateMobileMenu
    };
} else {
    // Browser environment
    window.StengardeValidation = {
        runAllValidations,
        displayBrowserInfo
    };
}

// Auto-run if loaded in browser
if (typeof window !== 'undefined' && window.document) {
    document.addEventListener('DOMContentLoaded', () => {
        displayBrowserInfo();
        runAllValidations();
    });
}