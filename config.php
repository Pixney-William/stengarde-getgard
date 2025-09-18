<?php
/**
 * Configuration file for Contact Form
 * Copy this file to config-local.php and update with your actual values
 * This allows you to keep sensitive data out of version control
 */

return [
    // Postmark Configuration
    'postmark' => [
        'api_key' => $_ENV['POSTMARK_API_KEY'] ?? 'YOUR_POSTMARK_SERVER_API_KEY',
        'from_email' => $_ENV['FROM_EMAIL'] ?? 'noreply@stengardegetgard.com',
        'to_email' => $_ENV['TO_EMAIL'] ?? 'info@stengardegetgard.com',
    ],

    // Form Configuration
    'form' => [
        'subjects' => [
            'Köpa ost' => 'Köpa Ost',
            'Övrigt' => 'Övrigt'
        ],
        'required_fields' => ['name', 'email', 'subject', 'message'],
        'min_message_length' => 10,
    ],

    // Security Configuration
    'security' => [
        'rate_limit' => [
            'enabled' => true,
            'max_attempts' => 5,
            'time_window' => 300, // 5 minutes
        ],
        'spam_words' => ['viagra', 'casino', 'loan', 'bitcoin', 'crypto'],
        'honeypot_field' => 'website', // Hidden field to catch bots
    ],

    // Email Template Configuration
    'email' => [
        'subject_prefix' => 'Nytt meddelande från kontaktformulär - ',
        'admin_notification' => true,
        'auto_reply' => false, // Set to true to send auto-reply to sender
    ],

    // Environment Configuration
    'environment' => [
        'debug' => $_ENV['APP_DEBUG'] ?? false,
        'log_submissions' => true,
        'log_path' => __DIR__ . '/logs/contact-form.log',
    ]
];
?>