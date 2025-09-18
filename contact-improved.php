<?php
/**
 * Advanced Contact Form Handler for Stengarde Gård
 * This version includes improved security, logging, and configuration management
 */

// Load configuration
$configFile = file_exists(__DIR__ . '/config-local.php') ? 'config-local.php' : 'config.php';
$config = require_once __DIR__ . '/' . $configFile;

// CORS headers for Vue.js integration
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

/**
 * Simple logging function
 */
function logMessage($message, $level = 'INFO') {
    global $config;

    if (!$config['environment']['log_submissions']) {
        return;
    }

    $logDir = dirname($config['environment']['log_path']);
    if (!is_dir($logDir)) {
        mkdir($logDir, 0755, true);
    }

    $timestamp = date('Y-m-d H:i:s');
    $clientIp = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $logEntry = "[{$timestamp}] [{$level}] [IP: {$clientIp}] {$message}" . PHP_EOL;

    error_log($logEntry, 3, $config['environment']['log_path']);
}

/**
 * Rate limiting check
 */
function checkRateLimit() {
    global $config;

    if (!$config['security']['rate_limit']['enabled']) {
        return true;
    }

    $clientIp = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $rateLimitFile = sys_get_temp_dir() . '/contact_rate_limit_' . md5($clientIp);

    $now = time();
    $timeWindow = $config['security']['rate_limit']['time_window'];
    $maxAttempts = $config['security']['rate_limit']['max_attempts'];

    // Read existing attempts
    $attempts = [];
    if (file_exists($rateLimitFile)) {
        $attempts = json_decode(file_get_contents($rateLimitFile), true) ?: [];
    }

    // Remove old attempts outside the time window
    $attempts = array_filter($attempts, function($timestamp) use ($now, $timeWindow) {
        return ($now - $timestamp) < $timeWindow;
    });

    // Check if limit is exceeded
    if (count($attempts) >= $maxAttempts) {
        logMessage("Rate limit exceeded for IP: {$clientIp}", 'WARNING');
        return false;
    }

    // Add current attempt
    $attempts[] = $now;
    file_put_contents($rateLimitFile, json_encode($attempts));

    return true;
}

/**
 * Validate and sanitize input data
 */
function validateInput($data, $config) {
    $errors = [];
    $requiredFields = $config['form']['required_fields'];

    // Check required fields
    foreach ($requiredFields as $field) {
        if (empty($data[$field]) || strlen(trim($data[$field])) < 1) {
            $errors[] = "Fältet '{$field}' är obligatoriskt";
        }
    }

    // Specific validations
    if (isset($data['email']) && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'En giltig e-postadress är obligatorisk';
    }

    if (isset($data['name']) && strlen(trim($data['name'])) < 2) {
        $errors[] = 'Namn måste vara minst 2 tecken';
    }

    if (isset($data['message']) && strlen(trim($data['message'])) < $config['form']['min_message_length']) {
        $errors[] = "Meddelande måste vara minst {$config['form']['min_message_length']} tecken";
    }

    // Check if subject is valid
    if (isset($data['subject']) && !in_array($data['subject'], array_keys($config['form']['subjects']))) {
        $errors[] = 'Ogiltigt ämne';
    }

    // Check for honeypot field (spam protection)
    if (isset($data[$config['security']['honeypot_field']]) && !empty($data[$config['security']['honeypot_field']])) {
        logMessage('Honeypot triggered for submission: ' . json_encode($data), 'WARNING');
        // Return success but don't actually send email
        return ['success' => true, 'honeypot' => true];
    }

    return ['success' => empty($errors), 'errors' => $errors];
}

/**
 * Check for spam content
 */
function checkSpam($data, $config) {
    $spamWords = $config['security']['spam_words'];
    $content = strtolower($data['message'] . ' ' . $data['name'] . ' ' . $data['email']);

    foreach ($spamWords as $word) {
        if (strpos($content, strtolower($word)) !== false) {
            logMessage('Spam detected: ' . $word . ' in submission: ' . json_encode($data), 'WARNING');
            return true;
        }
    }

    return false;
}

/**
 * Send email via Postmark API
 */
function sendEmailViaPostmark($data, $config) {
    $postmarkConfig = $config['postmark'];
    $emailConfig = $config['email'];

    $subject = $emailConfig['subject_prefix'] . $data['subject'];

    $textBody = "
Nytt meddelande från stengardegetgard.com

Namn: {$data['name']}
E-post: {$data['email']}
Ämne: {$data['subject']}

Meddelande:
{$data['message']}

---
Skickat: " . date('Y-m-d H:i:s') . "
IP-adress: " . ($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? 'unknown');

    $htmlBody = "
<h2>Nytt meddelande från stengardegetgard.com</h2>
<table style='border-collapse: collapse; width: 100%;'>
    <tr><td style='padding: 8px; border: 1px solid #ddd; font-weight: bold;'>Namn:</td><td style='padding: 8px; border: 1px solid #ddd;'>" . htmlspecialchars($data['name']) . "</td></tr>
    <tr><td style='padding: 8px; border: 1px solid #ddd; font-weight: bold;'>E-post:</td><td style='padding: 8px; border: 1px solid #ddd;'>" . htmlspecialchars($data['email']) . "</td></tr>
    <tr><td style='padding: 8px; border: 1px solid #ddd; font-weight: bold;'>Ämne:</td><td style='padding: 8px; border: 1px solid #ddd;'>" . htmlspecialchars($data['subject']) . "</td></tr>
</table>

<h3>Meddelande:</h3>
<div style='background: #f5f5f5; padding: 15px; border-left: 4px solid #007bff; margin: 20px 0;'>
    " . nl2br(htmlspecialchars($data['message'])) . "
</div>

<hr style='margin: 30px 0;'>
<p style='color: #666; font-size: 12px;'>
    <strong>Skickat:</strong> " . date('Y-m-d H:i:s') . "<br>
    <strong>IP-adress:</strong> " . ($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? 'unknown') . "
</p>";

    $postmarkData = [
        'From' => $postmarkConfig['from_email'],
        'To' => $postmarkConfig['to_email'],
        'Subject' => $subject,
        'TextBody' => $textBody,
        'HtmlBody' => $htmlBody,
        'ReplyTo' => $data['email'],
        'Tag' => 'contact-form'
    ];

    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, 'https://api.postmarkapp.com/email');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($postmarkData));
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Accept: application/json',
        'Content-Type: application/json',
        'X-Postmark-Server-Token: ' . $postmarkConfig['api_key']
    ]);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $error = curl_error($ch);
    curl_close($ch);

    if ($error) {
        logMessage('cURL error: ' . $error, 'ERROR');
        return ['success' => false, 'error' => 'cURL error: ' . $error];
    }

    $responseData = json_decode($response, true);

    if ($httpCode === 200 && $responseData && isset($responseData['MessageID'])) {
        logMessage('Email sent successfully. MessageID: ' . $responseData['MessageID'], 'INFO');
        return ['success' => true, 'messageId' => $responseData['MessageID']];
    } else {
        $errorMessage = isset($responseData['Message']) ? $responseData['Message'] : 'Unknown error';
        logMessage('Postmark error (HTTP ' . $httpCode . '): ' . $errorMessage, 'ERROR');
        return ['success' => false, 'error' => 'Postmark error: ' . $errorMessage];
    }
}

// Main execution
try {
    // Check rate limiting
    if (!checkRateLimit()) {
        http_response_code(429);
        echo json_encode([
            'success' => false,
            'message' => 'För många försök. Försök igen senare.'
        ]);
        exit();
    }

    // Get JSON input
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);

    if (!$data) {
        throw new Exception('Invalid JSON data');
    }

    // Sanitize input
    $data = [
        'name' => trim($data['name'] ?? ''),
        'email' => trim($data['email'] ?? ''),
        'subject' => trim($data['subject'] ?? ''),
        'message' => trim($data['message'] ?? '')
    ];

    // Validate input
    $validation = validateInput($data, $config);
    if (!$validation['success']) {
        echo json_encode([
            'success' => false,
            'message' => 'Validering misslyckades',
            'errors' => $validation['errors']
        ]);
        exit();
    }

    // Check for honeypot
    if (isset($validation['honeypot'])) {
        echo json_encode(['success' => true, 'message' => 'Meddelandet har skickats!']);
        exit();
    }

    // Check for spam
    if (checkSpam($data, $config)) {
        // Log potential spam but don't tell the sender
        echo json_encode(['success' => true, 'message' => 'Meddelandet har skickats!']);
        exit();
    }

    // Send email
    $result = sendEmailViaPostmark($data, $config);

    if ($result['success']) {
        logMessage('Contact form submitted successfully by: ' . $data['email'], 'INFO');
        echo json_encode([
            'success' => true,
            'message' => 'Meddelandet har skickats! Vi återkommer snarast.'
        ]);
    } else {
        // Log the error but don't expose details to the user
        logMessage('Contact form error: ' . $result['error'], 'ERROR');
        echo json_encode([
            'success' => false,
            'message' => 'Ett fel uppstod när meddelandet skulle skickas. Försök igen senare.'
        ]);
    }

} catch (Exception $e) {
    logMessage('Contact form exception: ' . $e->getMessage(), 'ERROR');
    echo json_encode([
        'success' => false,
        'message' => 'Ett oväntat fel uppstod. Försök igen senare.'
    ]);
}
?>