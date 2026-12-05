<?php
declare(strict_types=1);

/**
 * Local development router.
 *   cd php-backend
 *   php -S localhost:8000 router.php
 *
 * SECURITY: this router is an allowlist. It never serves files directly
 * (so .env, .sql, README, lib/, config/, database/ and anything else are NOT exposed).
 * Only these requests are executed:
 *   /                      -> api/health.php
 *   /api/health            -> api/health.php
 *   /api/<name>[.php]      -> api/<name>.php   (name = letters, digits, dashes)
 * Everything else returns a JSON 404.
 */

require_once __DIR__ . '/lib/Env.php';
Env::load(__DIR__ . '/.env');

$notFound = static function (): bool {
    http_response_code(404);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['success' => false, 'message' => 'Endpoint not found.']);
    return true;
};

$rawPath = (string) (parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/');
$path = rawurldecode($rawPath);

// Reject anything suspicious before routing: NUL bytes, backslashes, traversal, double slashes.
if (str_contains($path, "\0") || str_contains($path, '\\') || str_contains($path, '..') || str_contains($path, '//')) {
    return $notFound();
}

if ($path === '/' || $path === '/api/health' || $path === '/api/health.php') {
    require __DIR__ . '/api/health.php';
    return true;
}

if (preg_match('#^/api/([a-z0-9-]+)(?:\.php)?$#', $path, $matches) === 1) {
    $name = $matches[1];

    // test-db.php is a diagnostic page; only available when APP_ENV=development.
    if ($name === 'test-db' && Env::get('APP_ENV', 'production') !== 'development') {
        return $notFound();
    }

    $target = __DIR__ . '/api/' . $name . '.php';
    if (is_file($target)) {
        require $target;
        return true;
    }
}

return $notFound();
