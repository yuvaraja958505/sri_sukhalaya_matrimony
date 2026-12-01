<?php
// /api/routes/horoscope.php
$user = authenticate();
$userId = $user['user_id'];

// Get the user's profile_id
$stmt = $pdo->prepare("SELECT id FROM profiles WHERE user_id = ?");
$stmt->execute([$userId]);
$profileId = $stmt->fetchColumn();

if (!$profileId) {
    http_response_code(404);
    echo json_encode(['error' => 'Profile not found']);
    exit;
}

if ($method === 'GET') {
    $stmt = $pdo->prepare("SELECT * FROM horoscopes WHERE profile_id = ?");
    $stmt->execute([$profileId]);
    $horoscope = $stmt->fetch();
    if ($horoscope) {
        if ($horoscope['rasi_chart']) $horoscope['rasi_chart'] = json_decode($horoscope['rasi_chart'], true);
        if ($horoscope['amcham_chart']) $horoscope['amcham_chart'] = json_decode($horoscope['amcham_chart'], true);
    }
    echo json_encode($horoscope);
} elseif ($method === 'PUT' || $method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    $fields = [
        'birth_place', 'birth_date', 'birth_time', 'am_pm', 'lagnam', 
        'natchathiram', 'raasi', 'amcham', 'direction', 'year', 'month', 
        'day', 'expectations', 'expecting_places', 'avoid_vamsams'
    ];
    
    $updates = [];
    $values = [];
    
    foreach ($fields as $field) {
        if (isset($data[$field])) {
            $updates[] = "$field = ?";
            $values[] = $data[$field];
        }
    }
    
    // JSON arrays
    if (isset($data['rasi_chart'])) {
        $updates[] = "rasi_chart = ?";
        $values[] = json_encode($data['rasi_chart']);
    }
    if (isset($data['amcham_chart'])) {
        $updates[] = "amcham_chart = ?";
        $values[] = json_encode($data['amcham_chart']);
    }
    
    if (count($updates) > 0) {
        $values[] = $profileId;
        $sql = "UPDATE horoscopes SET " . implode(", ", $updates) . " WHERE profile_id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($values);
    }
    
    echo json_encode(['message' => 'Horoscope updated successfully']);
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method Not Allowed']);
}
?>
