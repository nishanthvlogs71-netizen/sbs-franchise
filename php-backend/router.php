<?php
declare(strict_types=1);

// Local development router for: php -S localhost:8080 router.php
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$fullPath = __DIR__ . $path;

if ($path !== '/' && is_file($fullPath)) {
    return false;
}

if ($path === '/' || $path === '/api/health') {
    require __DIR__ . '/api/health.php';
    return true;
}

http_response_code(404);
header('Content-Type: application/json');
echo json_encode(['success' => false, 'message' => 'Endpoint not found.']);
