<?php
// captcha.php — Issues a simple math CAPTCHA challenge and stores the answer in session.
// Returns JSON: { question, key }

declare(strict_types=1);
session_start();

header('Content-Type: application/json; charset=utf-8');

// Housekeeping: ensure store exists and purge old entries
if (!isset($_SESSION['captcha']) || !is_array($_SESSION['captcha'])) {
    $_SESSION['captcha'] = [];
}

$now = time();
foreach ($_SESSION['captcha'] as $k => $entry) {
    if (!isset($entry['expires']) || $now > (int)$entry['expires']) {
        unset($_SESSION['captcha'][$k]);
    }
}

// Generate new challenge
$a = random_int(1, 9);
$b = random_int(1, 9);
$answer = (string)($a + $b);
$key = bin2hex(random_bytes(16));

// Valid for 10 minutes
$_SESSION['captcha'][$key] = [
    'answer'  => $answer,
    'created' => $now,
    'expires' => $now + 600,
];

echo json_encode([
    'question' => "Wat is {$a} + {$b}?",
    'key' => $key,
]);

