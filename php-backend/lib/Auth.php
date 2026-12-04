<?php
declare(strict_types=1);

final class Auth
{
    private static function base64UrlEncode(string $data): string
    {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

    private static function base64UrlDecode(string $data): string
    {
        $remainder = strlen($data) % 4;
        if ($remainder > 0) {
            $data .= str_repeat('=', 4 - $remainder);
        }
        $decoded = base64_decode(strtr($data, '-_', '+/'), true);
        return $decoded === false ? '' : $decoded;
    }

    public static function issueToken(array $adminUser, array $adminConfig): string
    {
        $header = self::base64UrlEncode(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
        $now = time();
        $payload = self::base64UrlEncode(json_encode([
            'sub' => (int) $adminUser['id'],
            'email' => (string) $adminUser['email'],
            'name' => (string) $adminUser['name'],
            'role' => (string) $adminUser['role'],
            'iat' => $now,
            'exp' => $now + (int) $adminConfig['token_ttl_seconds'],
        ]));

        $signature = self::base64UrlEncode(
            hash_hmac('sha256', "{$header}.{$payload}", (string) $adminConfig['auth_secret'], true)
        );

        return "{$header}.{$payload}.{$signature}";
    }

    public static function verifyToken(string $token, array $adminConfig): ?array
    {
        $parts = explode('.', $token);
        if (count($parts) !== 3) {
            return null;
        }

        [$header, $payload, $signature] = $parts;
        $expected = self::base64UrlEncode(
            hash_hmac('sha256', "{$header}.{$payload}", (string) $adminConfig['auth_secret'], true)
        );

        if (!hash_equals($expected, $signature)) {
            return null;
        }

        $claims = json_decode(self::base64UrlDecode($payload), true);
        if (!is_array($claims) || !isset($claims['exp']) || (int) $claims['exp'] < time()) {
            return null;
        }

        return $claims;
    }

    public static function requireAdmin(array $adminConfig): array
    {
        $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
        if ($authHeader === '' && function_exists('apache_request_headers')) {
            $headers = apache_request_headers();
            $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';
        }

        if (!preg_match('/^Bearer\s+(.+)$/i', $authHeader, $matches)) {
            Response::json(['success' => false, 'message' => 'Authentication required.'], 401);
        }

        $claims = self::verifyToken(trim($matches[1]), $adminConfig);
        if ($claims === null) {
            Response::json(['success' => false, 'message' => 'Invalid or expired session token.'], 401);
        }

        return $claims;
    }
}
