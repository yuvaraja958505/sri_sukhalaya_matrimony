<?php
// /api/routes/profile.php
$user = authenticate();
$userId = $user['user_id'];

if ($method === 'GET' && empty($id)) {
    // Get own profile
    $stmt = $pdo->prepare("SELECT * FROM profiles WHERE user_id = ?");
    $stmt->execute([$userId]);
    $profile = $stmt->fetch();
    echo json_encode($profile);
} elseif ($method === 'GET' && !empty($id)) {
    // Get specific profile by profile ID
    $stmt = $pdo->prepare("
        SELECT p.*, h.raasi, h.natchathiram, h.birth_date, h.birth_time, h.birth_place, h.lagnam, h.amcham, h.direction, h.year, h.month, h.day, h.expectations, h.expecting_places, h.avoid_vamsams, h.rasi_chart, h.amcham_chart
        FROM profiles p
        LEFT JOIN horoscopes h ON p.id = h.profile_id
        WHERE p.id = ?
    ");
    $stmt->execute([$id]);
    $profile = $stmt->fetch();
    if ($profile) {
        if ($profile['rasi_chart']) $profile['rasi_chart'] = json_decode($profile['rasi_chart'], true);
        if ($profile['amcham_chart']) $profile['amcham_chart'] = json_decode($profile['amcham_chart'], true);
        echo json_encode($profile);
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'Profile not found']);
    }
} elseif ($method === 'PUT' || $method === 'POST') {
    // Update own profile
    $data = json_decode(file_get_contents("php://input"), true);
    
    // Make sure we only update allowed fields
    $fields = ['gothram', 'vamsam', 'name', 'age', 'height', 'education', 'job_title', 'income_per_month', 'income_per_year', 'father_name', 'mother_name', 'family_name', 'photo'];
    $updates = [];
    $values = [];
    
    foreach ($fields as $field) {
        if (isset($data[$field])) {
            $updates[] = "$field = ?";
            $values[] = $data[$field];
        }
    }
    
    if (count($updates) > 0) {
        $values[] = $userId; // for the WHERE clause
        $sql = "UPDATE profiles SET " . implode(", ", $updates) . " WHERE user_id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($values);
    }
    
    echo json_encode(['message' => 'Profile updated successfully']);
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method Not Allowed']);
}
?>
