<?php
/**
 * Contact Form Handler for Stengarde Gård
 * Handles form submissions and sends emails via Postmark
 */

// Configuration - Update these values for your setup
$POSTMARK_API_KEY = 'YOUR_POSTMARK_SERVER_API_KEY'; // Replace with your Postmark Server API key
$FROM_EMAIL = 'noreply@stengardegetgard.com'; // Must be verified in Postmark
$TO_EMAIL = 'info@stengardegetgard.com'; // Where to send contact form emails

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
 * Validate and sanitize input data
 */
function validateInput($data) {
    $errors = [];

    // Name validation
    if (empty($data['name']) || strlen(trim($data['name'])) < 2) {
        $errors[] = 'Namn är obligatoriskt och måste vara minst 2 tecken';
    }

    // Email validation
    if (empty($data['email']) || !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'En giltig e-postadress är obligatorisk';
    }

    // Subject validation
    if (empty($data['subject'])) {
        $errors[] = 'Ämne är obligatoriskt';
    }

    // Message validation
    if (empty($data['message']) || strlen(trim($data['message'])) < 10) {
        $errors[] = 'Meddelande är obligatoriskt och måste vara minst 10 tecken';
    }

    return $errors;
}

/**
 * Send email via Postmark API
 */
function sendEmailViaPostmark($data, $apiKey, $fromEmail, $toEmail) {
    $postmarkData = [
        'From' => $fromEmail,
        'To' => $toEmail,
        'Subject' => 'Nytt meddelande från kontaktformulär - ' . $data['subject'],
        'TextBody' => "
Nytt meddelande från stengardegetgard.com

Namn: {$data['name']}
E-post: {$data['email']}
Ämne: {$data['subject']}

Meddelande:
{$data['message']}

---
Skickat: " . date('Y-m-d H:i:s'),
        'HtmlBody' => "
<h2>Nytt meddelande från stengardegetgard.com</h2>
<p><strong>Namn:</strong> " . htmlspecialchars($data['name']) . "</p>
<p><strong>E-post:</strong> " . htmlspecialchars($data['email']) . "</p>
<p><strong>Ämne:</strong> " . htmlspecialchars($data['subject']) . "</p>
<p><strong>Meddelande:</strong></p>
<p>" . nl2br(htmlspecialchars($data['message'])) . "</p>
<hr>
<p><small>Skickat: " . date('Y-m-d H:i:s') . "</small></p>
        ",
        'ReplyTo' => $data['email']
    ];

    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, 'https://api.postmarkapp.com/email');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($postmarkData));
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Accept: application/json',
        'Content-Type: application/json',
        'X-Postmark-Server-Token: ' . $apiKey
    ]);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $error = curl_error($ch);
    curl_close($ch);

    if ($error) {
        return ['success' => false, 'error' => 'cURL error: ' . $error];
    }

    $responseData = json_decode($response, true);

    if ($httpCode === 200 && $responseData && isset($responseData['MessageID'])) {
        return ['success' => true, 'messageId' => $responseData['MessageID']];
    } else {
        $errorMessage = isset($responseData['Message']) ? $responseData['Message'] : 'Unknown error';
        return ['success' => false, 'error' => 'Postmark error: ' . $errorMessage];
    }
}

try {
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
    $errors = validateInput($data);
    if (!empty($errors)) {
        echo json_encode([
            'success' => false,
            'message' => 'Validation errors',
            'errors' => $errors
        ]);
        exit();
    }

    // Check for obvious spam
    $spamWords = ['viagra', 'casino', 'loan', 'bitcoin', 'crypto'];
    $messageContent = strtolower($data['message'] . ' ' . $data['name']);
    foreach ($spamWords as $word) {
        if (strpos($messageContent, $word) !== false) {
            // Log potential spam but don't tell the sender
            error_log('Potential spam blocked: ' . $data['email']);
            echo json_encode(['success' => true, 'message' => 'Message sent successfully']);
            exit();
        }
    }

    // Send email
    $result = sendEmailViaPostmark($data, $POSTMARK_API_KEY, $FROM_EMAIL, $TO_EMAIL);

    if ($result['success']) {
        echo json_encode([
            'success' => true,
            'message' => 'Meddelandet har skickats! Vi återkommer snarast.'
        ]);
    } else {
        // Log the error but don't expose details to the user
        error_log('Contact form error: ' . $result['error']);
        echo json_encode([
            'success' => false,
            'message' => 'Ett fel uppstod när meddelandet skulle skickas. Försök igen senare.'
        ]);
    }

} catch (Exception $e) {
    error_log('Contact form exception: ' . $e->getMessage());
    echo json_encode([
        'success' => false,
        'message' => 'Ett oväntat fel uppstod. Försök igen senare.'
    ]);
}
?>