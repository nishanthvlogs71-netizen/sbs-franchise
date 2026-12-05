<?php
declare(strict_types=1);

$config = require __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../lib/Response.php';
require_once __DIR__ . '/../lib/Database.php';

Response::applyCors($config['app']['allowed_origins']);

try {
    $pdo = Database::connection($config['db']);
    $pdo->query('SELECT 1');
    Response::json([
        'ok' => true,
        'service' => 'sbs-franchise-php-mysql',
        'database' => 'connected',
        'mailTo' => $config['mail']['to'],
        'mailCc' => $config['mail']['cc'],
    ]);
} catch (Throwable $e) {
    Response::json([
        'ok' => false,
        'service' => 'sbs-franchise-php-mysql',
        'database' => 'disconnected',
        'error' => $e->getMessage(),
    ], 500);
}
