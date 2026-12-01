<?php
// /api/routes/interest.php
$user = authenticate();
$userId = $user['user_id'];

if ($method === 'POST' && $action === 'send') {
    $data = json_decode(file_get_contents("php://input"), true);
    $toUserId = $data['to_user_id'] ?? null;
    
    if (!$toUserId) {
        http_response_code(400);
        echo json_encode(['error' => 'to_user_id required']);
        exit;
    }
    
    if ($userId == $toUserId) {
        http_response_code(400);
        echo json_encode(['error' => 'Cannot send interest to yourself']);
        exit;
    }
    
    // Check if already sent
    $stmt = $pdo->prepare("SELECT id FROM interests WHERE from_user_id = ? AND to_user_id = ?");
    $stmt->execute([$userId, $toUserId]);
    if ($stmt->fetch()) {
        echo json_encode(['message' => 'Interest already sent!']);
        exit;
    }
    
    $stmt = $pdo->prepare("INSERT INTO interests (from_user_id, to_user_id) VALUES (?, ?)");
    $stmt->execute([$userId, $toUserId]);
    
    echo json_encode(['message' => 'Interest sent successfully']);

} elseif ($method === 'GET' && $action === 'received') {
    
    $sql = "
        SELECT i.id as interest_id, i.status, i.sent_at,
               p.id as profile_id, p.name, p.age, p.photo, p.job_title
        FROM interests i
        JOIN profiles p ON i.from_user_id = p.user_id
        WHERE i.to_user_id = ?
        ORDER BY i.sent_at DESC
    ";
    
    $stmt = $pdo->prepare($sql);
    $stmt->execute([$userId]);
    $results = $stmt->fetchAll();
    
    echo json_encode($results);
    
} elseif ($method === 'GET' && $action === 'sent') {
    
    $sql = "
        SELECT i.id as interest_id, i.status, i.sent_at,
               p.id as profile_id, p.name, p.age, p.photo, p.job_title
        FROM interests i
        JOIN profiles p ON i.to_user_id = p.user_id
        WHERE i.from_user_id = ?
        ORDER BY i.sent_at DESC
    ";
    
    $stmt = $pdo->prepare($sql);
    $stmt->execute([$userId]);
    $results = $stmt->fetchAll();
    
    echo json_encode($results);

} elseif ($method === 'PUT' && !empty($id)) {
    // Target is interest table `id`
    $data = json_decode(file_get_contents("php://input"), true);
    $status = $data['status'] ?? ''; // accepted or rejected
    
    if (!in_array($status, ['accepted', 'rejected'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid status']);
        exit;
    }
    
    // Only the to_user_id can accept/reject
    $stmt = $pdo->prepare("UPDATE interests SET status = ? WHERE id = ? AND to_user_id = ?");
    $stmt->execute([$status, $id, $userId]);
    
    echo json_encode(['message' => 'Interest status updated to ' . $status]);

} else {
    http_response_code(404);
    echo json_encode(['error' => 'Interest route not found']);
}
?>
