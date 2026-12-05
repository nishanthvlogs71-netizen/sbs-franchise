<?php
declare(strict_types=1);

/**
 * Central configuration. ALL secrets and recipients come from php-backend/.env
 * (copy .env.example to .env). Nothing secret is stored in this file.
 */
require_once __DIR__ . '/../lib/Env.php';

Env::load(dirname(__DIR__) . '/.env');

// Fail with a clear JSON message (not a PHP fatal) when the backend has not been configured.
if (!Env::has('DB_NAME') && !is_file(dirname(__DIR__) . '/.env')) {
    if (PHP_SAPI !== 'cli') {
        http_response_code(503);
        header('Content-Type: application/json; charset=utf-8');
    }
    echo json_encode([
        'success' => false,
        'message' => 'Backend is not configured. Copy php-backend/.env.example to php-backend/.env and fill in the values.',
    ]);
    exit(1);
}

return [
    'app' => [
        'env' => Env::get('APP_ENV', 'production'),
        'allowed_origins' => Env::list('ALLOWED_ORIGINS', 'http://localhost:3000'),
    ],
    'db' => [
        'host' => Env::get('DB_HOST', '127.0.0.1'),
        'port' => Env::get('DB_PORT', '3306'),
        'name' => Env::get('DB_NAME', 'sbs_franchise'),
        'user' => Env::get('DB_USER', 'root'),
        'pass' => Env::get('DB_PASS', ''),
    ],
    // Mandatory recipients: every system email goes To MAIL_TO and CC MAIL_CC.
    'mail' => [
        'to' => Env::get('MAIL_TO', 'sbstechnologies.in@gmail.com'),
        'cc' => Env::get('MAIL_CC', 'nishanthvlogs71@gmail.com'),
        'from_email' => Env::get('MAIL_FROM_EMAIL', 'sbstechnologies.in@gmail.com'),
        'from_name' => Env::get('MAIL_FROM_NAME', 'SBS Technologies Franchise Portal'),
        'smtp_enabled' => Env::bool('SMTP_ENABLED', false),
        'smtp_host' => Env::get('SMTP_HOST', ''),
        'smtp_port' => (int) Env::get('SMTP_PORT', '587'),
        'smtp_encryption' => Env::get('SMTP_ENCRYPTION', 'tls'),
        'smtp_username' => Env::get('SMTP_USERNAME', ''),
        'smtp_password' => Env::get('SMTP_PASSWORD', ''),
    ],
    'admin' => [
        'auth_secret' => Env::get('ADMIN_AUTH_SECRET', ''),
        'token_ttl_seconds' => (int) Env::get('ADMIN_TOKEN_TTL_SECONDS', '28800'),
        'default_name' => Env::get('ADMIN_DEFAULT_NAME', 'SBS Admin'),
        'default_email' => Env::get('ADMIN_DEFAULT_EMAIL', ''),
        'default_password' => Env::get('ADMIN_DEFAULT_PASSWORD', ''),
    ],
    'ai' => [
        'provider' => Env::get('AI_PROVIDER', 'demo'),
        'openai_api_key' => Env::get('OPENAI_API_KEY', ''),
        'openai_model' => Env::get('OPENAI_MODEL', 'gpt-4o-mini'),
        'gemini_api_key' => Env::get('GEMINI_API_KEY', ''),
        'gemini_model' => Env::get('GEMINI_MODEL', 'gemini-2.0-flash'),
    ],
    'uploads' => [
        'base_dir' => dirname(__DIR__) . DIRECTORY_SEPARATOR . 'uploads',
        'max_bytes' => 5 * 1024 * 1024,
    ],
];
