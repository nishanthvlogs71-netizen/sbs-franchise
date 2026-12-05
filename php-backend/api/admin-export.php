<?php
declare(strict_types=1);

$config = require __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../lib/Response.php';
require_once __DIR__ . '/../lib/Database.php';
require_once __DIR__ . '/../lib/Auth.php';

Response::applyCors($config['app']['allowed_origins']);
Auth::requireAdmin($config['admin']);

try {
    $pdo = Database::connection($config['db']);
    $rows = $pdo->query(
        'SELECT reference_code, full_name, email, phone, city_state, profile, plan, status, mail_status, admin_notes, message, created_at
         FROM enquiries ORDER BY created_at DESC'
    )->fetchAll();

    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="sbs-franchise-enquiries.csv"');

    $out = fopen('php://output', 'w');
    fputcsv($out, [
        'Reference Code',
        'Full Name',
        'Email',
        'Phone',
        'City & State',
        'Profile',
        'Plan',
        'Status',
        'Mail Status',
        'Admin Notes',
        'Message',
        'Created At',
    ]);

    foreach ($rows as $row) {
        fputcsv($out, [
            $row['reference_code'],
            $row['full_name'],
            $row['email'],
            $row['phone'],
            $row['city_state'],
            $row['profile'],
            $row['plan'],
            $row['status'],
            $row['mail_status'],
            $row['admin_notes'] ?? '',
            $row['message'] ?? '',
            $row['created_at'],
        ]);
    }
    fclose($out);
    exit;
} catch (Throwable $e) {
    Response::json(['success' => false, 'message' => 'Export failed.'], 500);
}
