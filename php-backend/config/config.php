<?php
declare(strict_types=1);

/**
 * Loads key=value pairs from .env if present and returns structured config.
 */
function loadEnvFile(string $envPath): array
{
    $vars = [];
    if (!is_file($envPath) || !is_readable($envPath)) {
        return $vars;
    }

    $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return $vars;
    }

    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || str_starts_with($trimmed, '#')) {
            continue;
        }
        $pos = strpos($trimmed, '=');
        if ($pos === false) {
            continue;
        }
        $key = trim(substr($trimmed, 0, $pos));
        $value = trim(substr($trimmed, $pos + 1));
        $value = trim($value, "\"'");
        $vars[$key] = $value;
    }

    return $vars;
}

$env = loadEnvFile(__DIR__ . '/../.env');

$cfg = static function (string $key, string $default = '') use ($env): string {
    if (array_key_exists($key, $env)) {
        return $env[$key];
    }
    $sys = getenv($key);
    return $sys !== false ? (string) $sys : $default;
};

return [
    'app' => [
        'env' => $cfg('APP_ENV', 'production'),
        'allowed_origins' => array_filter(
            array_map('trim', explode(',', $cfg('ALLOWED_ORIGINS', 'http://localhost:3000,https://sbstechnologies.in,https://www.sbstechnologies.in')))
        ),
    ],
    'db' => [
        'host' => $cfg('DB_HOST', '127.0.0.1'),
        'port' => $cfg('DB_PORT', '3306'),
        'name' => $cfg('DB_NAME', 'sbs_franchise'),
        'user' => $cfg('DB_USER', 'root'),
        'pass' => $cfg('DB_PASS', ''),
    ],
    'mail' => [
        'to' => $cfg('MAIL_TO', 'sbstechnologies.in@gmail.com'),
        'cc' => $cfg('MAIL_CC', 'nishanthvlogs71@gmail.com'),
        'from_email' => $cfg('MAIL_FROM_EMAIL', 'sbstechnologies.in@gmail.com'),
        'from_name' => $cfg('MAIL_FROM_NAME', 'SBS Technologies Franchise Portal'),
        'smtp_enabled' => strtolower($cfg('SMTP_ENABLED', 'false')) === 'true',
        'smtp_host' => $cfg('SMTP_HOST', 'smtp.gmail.com'),
        'smtp_port' => (int) $cfg('SMTP_PORT', '587'),
        'smtp_encryption' => strtolower($cfg('SMTP_ENCRYPTION', 'tls')),
        'smtp_username' => $cfg('SMTP_USERNAME', ''),
        'smtp_password' => $cfg('SMTP_PASSWORD', ''),
    ],
    'admin' => [
        'auth_secret' => $cfg('ADMIN_AUTH_SECRET', 'sbs-franchise-default-secret-change-in-env'),
        'token_ttl_seconds' => 60 * 60 * 12, // 12 hours
        'default_name' => $cfg('ADMIN_DEFAULT_NAME', 'SBS Admin'),
        'default_email' => $cfg('ADMIN_DEFAULT_EMAIL', 'admin@sbstechnologies.in'),
        'default_password' => $cfg('ADMIN_DEFAULT_PASSWORD', 'ChangeMe@2026!'),
    ],
];
