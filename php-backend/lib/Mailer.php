<?php
declare(strict_types=1);

final class Mailer
{
    public static function sendFranchiseEnquiry(
        array $enquiry,
        array $mailConfig,
        ?PDO $pdo = null
    ): array {
        $toEmail = trim((string) ($mailConfig['to'] ?? 'sbstechnologies.in@gmail.com'));
        $ccEmail = trim((string) ($mailConfig['cc'] ?? 'nishanthvlogs71@gmail.com'));
        $fromEmail = trim((string) ($mailConfig['from_email'] ?? $toEmail));
        $fromName = trim((string) ($mailConfig['from_name'] ?? 'SBS Technologies Franchise Portal'));

        $subject = sprintf(
            'New SBS Franchise Enquiry [%s] - %s (%s)',
            $enquiry['reference_code'],
            $enquiry['full_name'],
            $enquiry['plan']
        );

        $htmlBody = self::buildHtmlBody($enquiry);
        $textBody = self::buildTextBody($enquiry);

        $boundary = '=_SBS_' . bin2hex(random_bytes(12));
        $mimeBody = self::buildMimeBody($boundary, $textBody, $htmlBody);

        $headers = [
            'MIME-Version: 1.0',
            sprintf('From: %s <%s>', self::encodeHeader($fromName), $fromEmail),
            sprintf('To: <%s>', $toEmail),
            sprintf('Cc: <%s>', $ccEmail),
            sprintf('Reply-To: %s <%s>', self::encodeHeader((string) $enquiry['full_name']), (string) $enquiry['email']),
            sprintf('Subject: %s', self::encodeHeader($subject)),
            sprintf('Content-Type: multipart/alternative; boundary="%s"', $boundary),
            'X-Mailer: SBS-Franchise-PHP/1.0',
        ];

        $transport = 'php_mail';
        $sent = false;
        $error = null;

        if (!empty($mailConfig['smtp_enabled']) && !empty($mailConfig['smtp_username']) && !empty($mailConfig['smtp_password'])) {
            $transport = 'smtp';
            [$sent, $error] = self::sendViaSmtp(
                $mailConfig,
                $fromEmail,
                [$toEmail, $ccEmail],
                implode("\r\n", $headers) . "\r\n\r\n" . $mimeBody
            );
        } else {
            // PHP mail() expects To & Subject as separate arguments
            $mailHeaders = array_filter(
                $headers,
                static fn(string $h): bool => !str_starts_with($h, 'To:') && !str_starts_with($h, 'Subject:')
            );
            $sent = @mail($toEmail, self::encodeHeader($subject), $mimeBody, implode("\r\n", $mailHeaders));
            if (!$sent) {
                $lastErr = error_get_last();
                $error = $lastErr['message'] ?? 'PHP mail() returned false. Configure SMTP settings in php-backend/.env for reliable delivery.';
            }
        }

        if ($pdo !== null && isset($enquiry['id'])) {
            self::recordMailLog(
                $pdo,
                (int) $enquiry['id'],
                $toEmail,
                $ccEmail,
                $subject,
                $sent ? 'sent' : 'failed',
                $transport,
                $error
            );
        }

        return [
            'sent' => $sent,
            'transport' => $transport,
            'to' => $toEmail,
            'cc' => $ccEmail,
            'error' => $error,
        ];
    }

    private static function recordMailLog(
        PDO $pdo,
        int $enquiryId,
        string $toEmail,
        string $ccEmail,
        string $subject,
        string $status,
        string $transport,
        ?string $error
    ): void {
        $stmt = $pdo->prepare(
            'INSERT INTO mail_logs (enquiry_id, to_email, cc_email, subject, status, transport, error_message)
             VALUES (:enquiry_id, :to_email, :cc_email, :subject, :status, :transport, :error_message)'
        );
        $stmt->execute([
            ':enquiry_id' => $enquiryId,
            ':to_email' => $toEmail,
            ':cc_email' => $ccEmail,
            ':subject' => $subject,
            ':status' => $status,
            ':transport' => $transport,
            ':error_message' => $error,
        ]);

        $update = $pdo->prepare(
            'UPDATE enquiries SET mail_status = :mail_status, mail_error = :mail_error WHERE id = :id'
        );
        $update->execute([
            ':mail_status' => $status,
            ':mail_error' => $error !== null ? substr($error, 0, 500) : null,
            ':id' => $enquiryId,
        ]);
    }

    private static function sendViaSmtp(
        array $config,
        string $fromEmail,
        array $recipients,
        string $rawMessage
    ): array {
        $host = (string) $config['smtp_host'];
        $port = (int) $config['smtp_port'];
        $encryption = (string) ($config['smtp_encryption'] ?? 'tls');
        $username = (string) $config['smtp_username'];
        $password = (string) $config['smtp_password'];

        $remote = ($encryption === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;
        $context = stream_context_create([
            'ssl' => [
                'verify_peer' => true,
                'verify_peer_name' => true,
                'allow_self_signed' => false,
            ],
        ]);

        $socket = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $context);
        if (!$socket) {
            return [false, "SMTP connection failed ({$errno}): {$errstr}"];
        }

        stream_set_timeout($socket, 15);

        try {
            self::expect($socket, [220]);
            self::command($socket, 'EHLO ' . ($_SERVER['SERVER_NAME'] ?? 'localhost'), [250]);

            if ($encryption === 'tls') {
                self::command($socket, 'STARTTLS', [220]);
                if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                    throw new RuntimeException('Failed to enable STARTTLS encryption.');
                }
                self::command($socket, 'EHLO ' . ($_SERVER['SERVER_NAME'] ?? 'localhost'), [250]);
            }

            self::command($socket, 'AUTH LOGIN', [334]);
            self::command($socket, base64_encode($username), [334]);
            self::command($socket, base64_encode($password), [235]);

            self::command($socket, "MAIL FROM:<{$fromEmail}>", [250]);
            foreach ($recipients as $rcpt) {
                $rcpt = trim($rcpt);
                if ($rcpt !== '') {
                    self::command($socket, "RCPT TO:<{$rcpt}>", [250, 251]);
                }
            }

            self::command($socket, 'DATA', [354]);
            // Dot-stuff lines beginning with a period per RFC 5321
            $escaped = preg_replace('/^\./m', '..', $rawMessage);
            fwrite($socket, $escaped . "\r\n.\r\n");
            self::expect($socket, [250]);

            self::command($socket, 'QUIT', [221]);
            fclose($socket);
            return [true, null];
        } catch (Throwable $e) {
            if (is_resource($socket)) {
                fclose($socket);
            }
            return [false, $e->getMessage()];
        }
    }

    private static function command($socket, string $cmd, array $expectedCodes): void
    {
        fwrite($socket, $cmd . "\r\n");
        self::expect($socket, $expectedCodes);
    }

    private static function expect($socket, array $expectedCodes): string
    {
        $response = '';
        while (($line = fgets($socket, 515)) !== false) {
            $response .= $line;
            if (isset($line[3]) && $line[3] === ' ') {
                break;
            }
        }
        $code = (int) substr($response, 0, 3);
        if (!in_array($code, $expectedCodes, true)) {
            throw new RuntimeException('SMTP error: ' . trim($response));
        }
        return $response;
    }

    private static function encodeHeader(string $value): string
    {
        $clean = str_replace(["\r", "\n"], '', $value);
        return '=?UTF-8?B?' . base64_encode($clean) . '?=';
    }

    private static function buildMimeBody(string $boundary, string $text, string $html): string
    {
        return "--{$boundary}\r\n"
            . "Content-Type: text/plain; charset=UTF-8\r\n"
            . "Content-Transfer-Encoding: 8bit\r\n\r\n"
            . $text . "\r\n\r\n"
            . "--{$boundary}\r\n"
            . "Content-Type: text/html; charset=UTF-8\r\n"
            . "Content-Transfer-Encoding: 8bit\r\n\r\n"
            . $html . "\r\n\r\n"
            . "--{$boundary}--\r\n";
    }

    private static function buildTextBody(array $e): string
    {
        return implode("\n", [
            'SBS TECHNOLOGIES - NEW FRANCHISE PARTNER ENQUIRY',
            '=================================================',
            "Reference Code : {$e['reference_code']}",
            "Full Name      : {$e['full_name']}",
            "Email          : {$e['email']}",
            "Phone          : {$e['phone']}",
            "City & State   : {$e['city_state']}",
            "Profile        : {$e['profile']}",
            "Selected Plan  : {$e['plan']}",
            'Message        : ' . ($e['message'] ?: 'N/A'),
            'Submitted At   : ' . ($e['created_at'] ?? gmdate('Y-m-d H:i:s')),
        ]);
    }

    private static function buildHtmlBody(array $e): string
    {
        $esc = static fn(?string $v): string => htmlspecialchars((string) $v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

        return <<<HTML
<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#f4f7fd;font-family:Arial,Helvetica,sans-serif;color:#0b1630;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f5;">
    <tr>
      <td style="background:#081633;padding:24px 28px;color:#ffffff;">
        <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#ffcc3d;font-weight:bold;">SBS Technologies • Franchise Partner Network</div>
        <h2 style="margin:8px 0 0;font-size:20px;color:#ffffff;">New Franchise Partner Enquiry</h2>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 28px;">
        <p style="margin:0 0 16px;font-size:14px;color:#5b6b8c;">
          Reference: <strong style="color:#081633;">{$esc($e['reference_code'])}</strong>
        </p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="8" style="border-collapse:collapse;font-size:14px;">
          <tr><td style="border-bottom:1px solid #e2e8f5;color:#5b6b8c;width:150px;"><strong>Full Name</strong></td><td style="border-bottom:1px solid #e2e8f5;">{$esc($e['full_name'])}</td></tr>
          <tr><td style="border-bottom:1px solid #e2e8f5;color:#5b6b8c;"><strong>Email</strong></td><td style="border-bottom:1px solid #e2e8f5;">{$esc($e['email'])}</td></tr>
          <tr><td style="border-bottom:1px solid #e2e8f5;color:#5b6b8c;"><strong>Phone</strong></td><td style="border-bottom:1px solid #e2e8f5;">{$esc($e['phone'])}</td></tr>
          <tr><td style="border-bottom:1px solid #e2e8f5;color:#5b6b8c;"><strong>City & State</strong></td><td style="border-bottom:1px solid #e2e8f5;">{$esc($e['city_state'])}</td></tr>
          <tr><td style="border-bottom:1px solid #e2e8f5;color:#5b6b8c;"><strong>Profile</strong></td><td style="border-bottom:1px solid #e2e8f5;">{$esc($e['profile'])}</td></tr>
          <tr><td style="border-bottom:1px solid #e2e8f5;color:#5b6b8c;"><strong>Selected Plan</strong></td><td style="border-bottom:1px solid #e2e8f5;color:#1b46b8;"><strong>{$esc($e['plan'])}</strong></td></tr>
          <tr><td style="color:#5b6b8c;vertical-align:top;"><strong>Message</strong></td><td>{$esc($e['message'] ?: 'N/A')}</td></tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="background:#f4f7fd;padding:14px 28px;font-size:12px;color:#5b6b8c;">
        SBS Technologies • Smart Business Solutions • 1/166, Vallalar Street, Municipal Colony Road, Erode, Tamil Nadu – 638004
      </td>
    </tr>
  </table>
</body>
</html>
HTML;
    }
}
