<?php
declare(strict_types=1);

$config = require __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../lib/Response.php';
require_once __DIR__ . '/../lib/Database.php';
require_once __DIR__ . '/../lib/Auth.php';
require_once __DIR__ . '/../lib/Audit.php';
require_once __DIR__ . '/../lib/AiEngine.php';
require_once __DIR__ . '/../lib/SeoEngine.php';

Response::applyCors($config['app']['allowed_origins']);
$admin = Auth::requireAdmin($config['admin']);
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

try {
    $pdo = Database::connection($config['db']);
    $aiStatus = AiEngine::status($config['ai'], $pdo);

    if ($method === 'GET') {
        $pages = $pdo->query('SELECT * FROM seo_pages ORDER BY page_path ASC')->fetchAll();
        $keywords = $pdo->query(
            'SELECT sk.*, fc.name AS category_name FROM seo_keywords sk LEFT JOIN franchise_categories fc ON fc.id = sk.category_id ORDER BY sk.created_at DESC'
        )->fetchAll();
        $issues = $pdo->query('SELECT * FROM seo_issues ORDER BY FIELD(severity,"critical","warning","info"), created_at DESC LIMIT 150')->fetchAll();
        $suggestions = $pdo->query('SELECT * FROM seo_suggestions ORDER BY created_at DESC LIMIT 150')->fetchAll();
        $analyses = $pdo->query('SELECT * FROM seo_analyses ORDER BY created_at DESC LIMIT 50')->fetchAll();

        $avgScore = 0.0;
        $scoredCount = 0;
        foreach ($pages as $p) {
            if ($p['seo_score'] !== null) {
                $avgScore += (float) $p['seo_score'];
                $scoredCount++;
            }
        }
        $openIssues = count(array_filter($issues, static fn(array $i): bool => $i['status'] === 'open'));

        Response::json([
            'success' => true,
            'aiStatus' => $aiStatus,
            'summary' => [
                'totalPages' => count($pages),
                'averageScore' => $scoredCount > 0 ? round($avgScore / $scoredCount, 1) : 0,
                'openIssues' => $openIssues,
                'totalKeywords' => count($keywords),
                'sitemapCount' => count(array_filter($pages, static fn(array $p): bool => (int) $p['in_sitemap'] === 1)),
            ],
            'pages' => $pages,
            'keywords' => $keywords,
            'issues' => $issues,
            'suggestions' => $suggestions,
            'analyses' => $analyses,
        ]);
    }

    if ($method === 'POST') {
        $input = Response::getJsonBody();
        $action = (string) ($input['action'] ?? 'analyze');

        if ($action === 'add_page') {
            $path = '/' . ltrim(trim((string) ($input['pagePath'] ?? '')), '/');
            if ($path === '/') {
                $path = '/';
            }
            $pdo->prepare(
                'INSERT INTO seo_pages (page_path, meta_title, meta_description, canonical_url, robots, in_sitemap)
                 VALUES (:path, :title, :desc, :canon, :robots, :sm)
                 ON DUPLICATE KEY UPDATE meta_title = COALESCE(VALUES(meta_title), meta_title)'
            )->execute([
                ':path' => $path,
                ':title' => trim((string) ($input['metaTitle'] ?? '')) ?: null,
                ':desc' => trim((string) ($input['metaDescription'] ?? '')) ?: null,
                ':canon' => 'https://sbstechnologies.in' . $path,
                ':robots' => 'index,follow',
                ':sm' => 1,
            ]);
            Response::json(['success' => true, 'message' => 'SEO page tracked.'], 201);
        }

        if ($action === 'add_keyword') {
            $pageId = !empty($input['pageId']) ? (int) $input['pageId'] : null;
            $keyword = trim((string) ($input['keyword'] ?? ''));
            $categoryId = !empty($input['categoryId']) ? (int) $input['categoryId'] : null;
            $priority = in_array(($input['priority'] ?? 'medium'), ['low', 'medium', 'high'], true) ? $input['priority'] : 'medium';

            if (mb_strlen($keyword) < 2) {
                Response::json(['success' => false, 'message' => 'Keyword must be at least 2 characters.'], 422);
            }

            $pdo->prepare(
                'INSERT IGNORE INTO seo_keywords (page_id, keyword, category_id, source, priority) VALUES (:pid, :kw, :cid, :src, :prio)'
            )->execute([
                ':pid' => $pageId,
                ':kw' => $keyword,
                ':cid' => $categoryId,
                ':src' => 'manual',
                ':prio' => $priority,
            ]);
            Response::json(['success' => true, 'message' => 'Keyword saved.'], 201);
        }

        // Analyze Page
        $pageId = (int) ($input['pageId'] ?? 0);
        if ($pageId <= 0) {
            Response::json(['success' => false, 'message' => 'Valid pageId is required.'], 422);
        }

        $pStmt = $pdo->prepare('SELECT * FROM seo_pages WHERE id = :id LIMIT 1');
        $pStmt->execute([':id' => $pageId]);
        $page = $pStmt->fetch();
        if (!$page) {
            Response::json(['success' => false, 'message' => 'SEO page not found.'], 404);
        }

        $kStmt = $pdo->prepare('SELECT * FROM seo_keywords WHERE page_id = :pid');
        $kStmt->execute([':pid' => $pageId]);
        $kws = $kStmt->fetchAll();

        $analysis = SeoEngine::analyzePage($page, $kws, $config['ai'], $pdo);

        $anIns = $pdo->prepare(
            'INSERT INTO seo_analyses (page_id, score, provider, is_demo, summary) VALUES (:pid, :sc, :prov, :demo, :sum)'
        );
        $anIns->execute([
            ':pid' => $pageId,
            ':sc' => $analysis['score'],
            ':prov' => $analysis['provider'],
            ':demo' => $analysis['is_demo'] ? 1 : 0,
            ':sum' => $analysis['summary'],
        ]);
        $analysisId = (int) $pdo->lastInsertId();

        // Refresh open issues for this page
        $pdo->prepare("UPDATE seo_issues SET status = 'fixed' WHERE page_id = :pid AND status = 'open'")->execute([':pid' => $pageId]);
        $isIns = $pdo->prepare(
            'INSERT INTO seo_issues (page_id, analysis_id, issue_type, severity, description, suggestion, status)
             VALUES (:pid, :aid, :type, :sev, :desc, :sug, "open")'
        );
        foreach ($analysis['issues'] as $iss) {
            $isIns->execute([
                ':pid' => $pageId,
                ':aid' => $analysisId,
                ':type' => $iss['type'],
                ':sev' => $iss['severity'],
                ':desc' => $iss['desc'],
                ':sug' => $iss['suggestion'],
            ]);
        }

        $sgIns = $pdo->prepare(
            'INSERT INTO seo_suggestions (page_id, field_name, current_value, suggested_value, provider, is_demo, status)
             VALUES (:pid, :fld, :cur, :sug, :prov, :demo, "pending")'
        );
        foreach ($analysis['suggestions'] as $sg) {
            $sgIns->execute([
                ':pid' => $pageId,
                ':fld' => $sg['field'],
                ':cur' => $sg['current'],
                ':sug' => $sg['suggested'],
                ':prov' => $analysis['provider'],
                ':demo' => $analysis['is_demo'] ? 1 : 0,
            ]);
        }

        $pdo->prepare('UPDATE seo_pages SET seo_score = :sc, last_analyzed_at = NOW() WHERE id = :id')
            ->execute([':sc' => $analysis['score'], ':id' => $pageId]);

        AiEngine::logUsage($pdo, 'seo', $analysis['provider'], $analysis['is_demo'], 'success');
        Audit::log($pdo, 'admin', (int) ($admin['sub'] ?? 0), 'seo_page_analyzed', 'seo_pages', $pageId, "Score {$analysis['score']}");

        Response::json([
            'success' => true,
            'analysis' => $analysis,
            'message' => 'SEO analysis completed.',
        ]);
    }

    if ($method === 'PATCH') {
        $input = Response::getJsonBody();
        $action = (string) ($input['action'] ?? 'update_page');

        if ($action === 'issue_status') {
            $issueId = (int) ($input['issueId'] ?? 0);
            $status = in_array(($input['status'] ?? 'fixed'), ['open', 'fixed', 'ignored'], true) ? $input['status'] : 'fixed';
            $pdo->prepare('UPDATE seo_issues SET status = :st WHERE id = :id')->execute([':st' => $status, ':id' => $issueId]);
            Response::json(['success' => true, 'message' => 'SEO issue updated.']);
        }

        if ($action === 'suggestion_status') {
            $sgId = (int) ($input['suggestionId'] ?? 0);
            $status = in_array(($input['status'] ?? 'applied'), ['pending', 'applied', 'dismissed'], true) ? $input['status'] : 'applied';
            $pdo->prepare('UPDATE seo_suggestions SET status = :st WHERE id = :id')->execute([':st' => $status, ':id' => $sgId]);
            Response::json(['success' => true, 'message' => 'SEO suggestion updated.']);
        }

        $pageId = (int) ($input['id'] ?? 0);
        if ($pageId <= 0) {
            Response::json(['success' => false, 'message' => 'Valid page id is required.'], 422);
        }

        $pdo->prepare(
            'UPDATE seo_pages
             SET meta_title = :title, meta_description = :desc, canonical_url = :canon,
                 og_title = :ogt, og_description = :ogd, og_image = :ogi,
                 robots = :robots, schema_json = :schema, in_sitemap = :sm
             WHERE id = :id'
        )->execute([
            ':title' => trim((string) ($input['metaTitle'] ?? '')) ?: null,
            ':desc' => trim((string) ($input['metaDescription'] ?? '')) ?: null,
            ':canon' => trim((string) ($input['canonicalUrl'] ?? '')) ?: null,
            ':ogt' => trim((string) ($input['ogTitle'] ?? '')) ?: null,
            ':ogd' => trim((string) ($input['ogDescription'] ?? '')) ?: null,
            ':ogi' => trim((string) ($input['ogImage'] ?? '')) ?: null,
            ':robots' => trim((string) ($input['robots'] ?? 'index,follow')) ?: 'index,follow',
            ':schema' => trim((string) ($input['schemaJson'] ?? '')) ?: null,
            ':sm' => !empty($input['inSitemap']) ? 1 : 0,
            ':id' => $pageId,
        ]);

        Audit::log($pdo, 'admin', (int) ($admin['sub'] ?? 0), 'seo_page_updated', 'seo_pages', $pageId);
        Response::json(['success' => true, 'message' => 'SEO metadata saved.']);
    }

    if ($method === 'DELETE') {
        $kwId = (int) ($_GET['keywordId'] ?? 0);
        if ($kwId > 0) {
            $pdo->prepare('DELETE FROM seo_keywords WHERE id = :id')->execute([':id' => $kwId]);
            Response::json(['success' => true, 'message' => 'Keyword removed.']);
        }
        Response::json(['success' => false, 'message' => 'Specify keywordId to delete.'], 422);
    }

    Response::json(['success' => false, 'message' => 'Method not allowed.'], 405);
} catch (Throwable $e) {
    Response::json([
        'success' => false,
        'message' => 'SEO API error.',
        'error' => $config['app']['env'] === 'development' ? $e->getMessage() : null,
    ], 500);
}
