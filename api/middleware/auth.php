<?php
require_once __DIR__ . '/../config/jwt.php';

function authenticate() {
    $headers = apache_request_headers();
    $authHeader = isset($headers['Authorization']) ? $headers['Authorization'] : (isset($headers['authorization']) ? $headers['authorization'] : '');
    
    if (preg_match('/Bearer\s(\S+)/', $authHeader, $matches)) {
        $jwt = $matches[1];
        $decoded = jwt_decode($jwt);
        if ($decoded && isset($decoded['user_id'])) {
            return $decoded; // Returns payload (user_id, role)
        }
    }
    
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized Access']);
    exit;
}

function authenticateAdmin() {
    $user = authenticate();
    if ($user['role'] !== 'admin') {
        http_response_code(403);
        echo json_encode(['error' => 'Forbidden: Admins Only']);
        exit;
    }
    return $user;
}
?>
