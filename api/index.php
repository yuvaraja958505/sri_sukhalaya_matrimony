<?php
// CORS Handling (in case .htaccess doesn't fully cover it for some environments)
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/config/db.php';
require_once __DIR__ . '/middleware/auth.php';

// Parse the request URI
$requestUri = $_SERVER['REQUEST_URI'];
// Base path might need to be adjusted depending on the local setup
$basePath = '/metrimony/api/'; 
$routePath = str_replace($basePath, '', $requestUri);
$routePath = explode('?', $routePath)[0]; // Remove query string
$routePath = ltrim($routePath, '/');

$method = $_SERVER['REQUEST_METHOD'];
$pathParts = explode('/', $routePath);

$resource = $pathParts[0] ?? '';
$action = $pathParts[1] ?? '';
$id = $pathParts[2] ?? '';

// Basic Router
if ($resource === 'auth') {
    require_once __DIR__ . '/routes/auth.php';
} elseif ($resource === 'profile') {
    require_once __DIR__ . '/routes/profile.php';
} elseif ($resource === 'horoscope') {
    require_once __DIR__ . '/routes/horoscope.php';
} elseif ($resource === 'siblings') {
    require_once __DIR__ . '/routes/siblings.php';
} elseif ($resource === 'upload') {
    require_once __DIR__ . '/routes/upload.php';
} elseif ($resource === 'search') {
    require_once __DIR__ . '/routes/search.php';
} elseif ($resource === 'interest') {
    require_once __DIR__ . '/routes/interest.php';
} elseif ($resource === 'admin') {
    require_once __DIR__ . '/routes/admin.php';
} else {
    http_response_code(404);
    echo json_encode(['error' => 'API Route Not Found', 'path' => $routePath]);
}
?>
