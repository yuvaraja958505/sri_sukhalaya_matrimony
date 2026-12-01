<?php
// /api/routes/siblings.php
$user = authenticate();
$userId = $user['user_id'];

$stmt = $pdo->prepare("SELECT id FROM profiles WHERE user_id = ?");
$stmt->execute([$userId]);
$profileId = $stmt->fetchColumn();

if (!$profileId) {
    http_response_code(404);
    echo json_encode(['error' => 'Profile not found']);
    exit;
}

if ($method === 'GET') {
    $stmt = $pdo->prepare("SELECT * FROM siblings WHERE profile_id = ?");
    $stmt->execute([$profileId]);
    echo json_encode($stmt->fetchAll());
    
} elseif ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    $name = $data['name'] ?? '';
    $age = $data['age'] ?? null;
    $gender = $data['gender'] ?? 'ஆண்'; // Male/Female mapping in UI
    $is_married = $data['is_married'] ?? 'இல்லை'; // Yes/No
    
    if (!$name) {
        http_response_code(400);
        echo json_encode(['error' => 'Sibling name is required']);
        exit;
    }
    
    // Check limit
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM siblings WHERE profile_id = ?");
    $stmt->execute([$profileId]);
    if ($stmt->fetchColumn() >= 4) {
        http_response_code(400);
        echo json_encode(['error' => 'Maximum 4 siblings allowed']);
        exit;
    }
    
    $stmt = $pdo->prepare("INSERT INTO siblings (profile_id, name, age, gender, is_married) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$profileId, $name, $age, $gender, $is_married]);
    
    echo json_encode([
        'message' => 'Sibling added',
        'id' => $pdo->lastInsertId()
    ]);
    
} elseif ($method === 'DELETE' && !empty($id)) {
    // Only delete if it belongs to this profile
    $stmt = $pdo->prepare("DELETE FROM siblings WHERE id = ? AND profile_id = ?");
    $stmt->execute([$id, $profileId]);
    
    echo json_encode(['message' => 'Sibling removed']);
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method Not Allowed']);
}
?>
