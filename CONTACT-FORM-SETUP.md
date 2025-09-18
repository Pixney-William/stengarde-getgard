# Contact Form Setup for Stengarde Gård Static Site

This guide explains how to set up email functionality for your contact form using Postmark and PHP.

## 📁 Files Created

1. **`contact.php`** - PHP backend script that handles form submissions and sends emails via Postmark
2. **`contact-form.html`** - Standalone HTML form with vanilla JavaScript (no dependencies)
3. **`contact-vue-component.js`** - Vue.js component that matches your original design
4. **`CONTACT-FORM-SETUP.md`** - This setup guide

## 🔧 Setup Instructions

### Step 1: Configure Postmark

1. **Get your Postmark Server API Key:**
   - Log into your Postmark account
   - Go to Servers > Your Server > API Tokens
   - Copy your "Server API token"

2. **Set up sender signature:**
   - In Postmark, go to Sender Signatures
   - Add and verify `noreply@stengardegetgard.com` (or your preferred sender email)
   - Make sure the domain is verified

### Step 2: Configure the PHP Script

1. **Edit `contact.php` and update these variables:**

```php
// Configuration - Update these values for your setup
$POSTMARK_API_KEY = 'YOUR_POSTMARK_SERVER_API_KEY'; // Replace with your actual API key
$FROM_EMAIL = 'noreply@stengardegetgard.com'; // Must be verified in Postmark
$TO_EMAIL = 'info@stengardegetgard.com'; // Where to send contact form emails
```

2. **Upload `contact.php` to your Digital Ocean server**
   - Place it in your website's root directory (same level as your HTML files)
   - Make sure PHP is enabled on your server (should be by default with Ploi)

### Step 3: Choose Your Form Implementation

You have three options:

#### Option A: Standalone HTML Form (Recommended for quick setup)

1. **Use the provided HTML form:**
   - Open `contact-form.html` in a browser to test
   - Copy the form HTML and JavaScript into your existing `kontakt.html`
   - Customize the styling to match your site

2. **Integration example:**
```html
<!-- Add this where you want the contact form -->
<div id="contactform" class="o-contactform">
    <!-- SVG background from your original design -->
    <svg>...</svg>

    <div class="container">
        <div class="row">
            <!-- Copy the form HTML from contact-form.html here -->
            <form id="contactForm">
                <!-- Form fields -->
            </form>
        </div>
    </div>
</div>

<!-- Add the JavaScript at the bottom of your page -->
<script>
    // Copy the JavaScript from contact-form.html here
</script>
```

#### Option B: Vue.js Component (If you want to keep Vue.js)

1. **Include required dependencies in your HTML:**
```html
<!-- Vue.js -->
<script src="https://cdn.jsdelivr.net/npm/vue@2.6.14/dist/vue.min.js"></script>

<!-- Axios for HTTP requests -->
<script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>

<!-- VeeValidate for form validation -->
<script src="https://cdn.jsdelivr.net/npm/vee-validate@3.4.14/dist/vee-validate.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vee-validate@3.4.14/dist/rules.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vee-validate@3.4.14/dist/locale/sv.json"></script>
```

2. **Include the Vue component:**
```html
<script src="./contact-vue-component.js"></script>
```

3. **Mount the component:**
```html
<div id="contactform"></div>

<script>
new Vue({
    el: '#contactform',
    components: {
        'contact-form': ContactFormComponent
    },
    template: '<contact-form url="./contact.php"></contact-form>'
});
</script>
```

#### Option C: Simple Form Without JavaScript

If you want a basic form that works without JavaScript:

```html
<form action="contact.php" method="POST" accept-charset="UTF-8">
    <input type="hidden" name="_token" value="contact_form">

    <div>
        <label for="name">Namn:</label>
        <input type="text" name="name" id="name" required>
    </div>

    <div>
        <label for="email">E-post:</label>
        <input type="email" name="email" id="email" required>
    </div>

    <div>
        <label for="subject">Ämne:</label>
        <select name="subject" id="subject" required>
            <option value="">Välj ämne</option>
            <option value="Köpa ost">Köpa Ost</option>
            <option value="Övrigt">Övrigt</option>
        </select>
    </div>

    <div>
        <label for="message">Meddelande:</label>
        <textarea name="message" id="message" required></textarea>
    </div>

    <button type="submit">Skicka</button>
</form>
```

**Note:** For this option, you'll need to modify `contact.php` to handle `$_POST` data instead of JSON.

### Step 4: Upload and Test

1. **Upload files to your server:**
   - Upload `contact.php` to your website root
   - Upload your updated HTML files
   - If using Vue.js, upload `contact-vue-component.js`

2. **Test the form:**
   - Visit your contact page
   - Fill out the form with test data
   - Submit the form
   - Check that you receive the email
   - Check browser console for any errors

### Step 5: Security and Production Considerations

1. **Environment Variables (Recommended):**
   Instead of hardcoding your API key in the PHP file, use environment variables:

```php
// Better security - use environment variables
$POSTMARK_API_KEY = $_ENV['POSTMARK_API_KEY'] ?? getenv('POSTMARK_API_KEY');
$FROM_EMAIL = $_ENV['FROM_EMAIL'] ?? 'noreply@stengardegetgard.com';
$TO_EMAIL = $_ENV['TO_EMAIL'] ?? 'info@stengardegetgard.com';
```

2. **Set environment variables in Ploi:**
   - Go to your site in Ploi
   - Navigate to Environment > Environment Variables
   - Add:
     - `POSTMARK_API_KEY` = your actual API key
     - `FROM_EMAIL` = noreply@stengardegetgard.com
     - `TO_EMAIL` = info@stengardegetgard.com

3. **Rate Limiting:**
   Consider adding rate limiting to prevent spam. You can do this by:
   - Storing submission timestamps in a file or database
   - Limiting submissions per IP address
   - Adding a simple captcha

## 🚨 Troubleshooting

### Common Issues

1. **CORS Errors:**
   - Make sure your `contact.php` file includes the CORS headers
   - Ensure you're testing on the actual domain, not `file://`

2. **Postmark Errors:**
   - Check that your API key is correct
   - Verify that your sender email is verified in Postmark
   - Check Postmark's activity log for detailed error messages

3. **PHP Errors:**
   - Check your server's error logs
   - Make sure PHP is enabled
   - Verify that cURL is available (required for Postmark API calls)

4. **Form Not Submitting:**
   - Check browser console for JavaScript errors
   - Verify the form action URL is correct
   - Make sure the PHP file is accessible

### Testing Commands

Test that your PHP script is working:

```bash
# Test the PHP script directly
curl -X POST https://yourdomain.com/contact.php \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","subject":"Test","message":"This is a test message"}'
```

## 📞 Support

If you encounter issues:

1. Check the browser console for JavaScript errors
2. Check your server error logs
3. Verify your Postmark account activity
4. Test the PHP script directly using the curl command above

## 🔐 Security Best Practices

- Use environment variables for sensitive data
- Implement rate limiting
- Validate and sanitize all inputs (already included)
- Consider adding CAPTCHA for public forms
- Keep your PHP version updated
- Use HTTPS (should be enabled by default with Ploi)

## 📈 Alternative Solutions

If you prefer not to use PHP, consider these alternatives:

1. **Formspree:** Simple form handling service
2. **Netlify Forms:** If you move to Netlify hosting
3. **EmailJS:** Client-side email sending
4. **Basin:** Form handling service
5. **Postmark's form service:** Direct form posting to Postmark

Your current setup with PHP + Postmark gives you the most control and is cost-effective for your needs.