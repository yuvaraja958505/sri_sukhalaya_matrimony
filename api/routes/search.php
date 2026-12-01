<?php
// /api/routes/search.php
$user = authenticate();
// Must be approved to search
$stmt = $pdo->prepare("SELECT is_approved FROM users WHERE id = ?");
$stmt->execute([$user['user_id']]);
$isApproved = $stmt->fetchColumn();

if (!$isApproved && $user['role'] !== 'admin') {
    http_response_code(403);
    echo json_encode(['error' => 'Your profile is pending approval. You cannot browse profiles yet.']);
    exit;
}

if ($method === 'GET') {
    // Build dynamic query
    $sql = "
        SELECT p.id, p.serial_no, p.name, p.age, p.job_title, p.photo, h.raasi, h.natchathiram
        FROM profiles p
        JOIN users u ON p.user_id = u.id
        LEFT JOIN horoscopes h ON p.id = h.profile_id
        WHERE u.is_approved = 1 AND u.id != ?
    ";
    
    $params = [$user['user_id']];
    
    $raasi = $_GET['raasi'] ?? '';
    $star = $_GET['star'] ?? '';
    $gothram = $_GET['gothram'] ?? '';
    $ageMin = $_GET['age_min'] ?? '';
    $ageMax = $_GET['age_max'] ?? '';
    
    if ($raasi) {
        $sql .= " AND h.raasi = ?";
        $params[] = $raasi;
    }
    if ($star) {
        $sql .= " AND h.natchathiram = ?";
        $params[] = $star;
    }
    if ($gothram) {
        $sql .= " AND p.gothram LIKE ?";
        $params[] = "%$gothram%";
    }
    if ($ageMin !== '') {
        $sql .= " AND p.age >= ?";
        $params[] = (int)$ageMin;
    }
    if ($ageMax !== '') {
        $sql .= " AND p.age <= ?";
        $params[] = (int)$ageMax;
    }
    
    // Gender query logic can go here (filtering out your own gender usually, ignoring for simplicity if not strictly asked, but assuming simple gender match)
    $gender = $_GET['gender'] ?? ''; // Optional
    
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $results = $stmt->fetchAll();
    
    echo json_encode($results);

} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method Not Allowed']);
}
?>
