<?php
// /api/routes/admin.php
$admin = authenticateAdmin();

if ($method === 'GET' && $action === 'dashboard') {
    
    $stmt = $pdo->query("SELECT COUNT(*) FROM profiles");
    $totalProfiles = $stmt->fetchColumn();
    
    $stmt = $pdo->query("SELECT COUNT(*) FROM users WHERE is_approved = 0 AND role = 'user'");
    $pendingApproval = $stmt->fetchColumn();
    
    $stmt = $pdo->query("SELECT COUNT(*) FROM users WHERE role = 'user'");
    $totalUsers = $stmt->fetchColumn();
    
    // Simple placeholder for 'approved today'
    $stmt = $pdo->query("SELECT COUNT(*) FROM users WHERE is_approved = 1 AND DATE(created_at) = CURDATE() AND role = 'user'");
    $approvedToday = $stmt->fetchColumn();
    
    echo json_encode([
        'totalProfiles' => $totalProfiles,
        'pendingApproval' => $pendingApproval,
        'approvedToday' => $approvedToday,
        'totalUsers' => $totalUsers
    ]);

} elseif ($method === 'GET' && $action === 'profiles') {
    
    $sql = "
        SELECT p.id, p.serial_no, p.name, p.age, p.job_title, p.photo, 
               h.raasi, h.natchathiram, u.is_approved, u.created_at
        FROM profiles p
        JOIN users u ON p.user_id = u.id
        LEFT JOIN horoscopes h ON p.id = h.profile_id
        WHERE u.role = 'user'
    ";
    
    $params = [];
    
    // Filtering logic
    $raasi = $_GET['raasi'] ?? '';
    $star = $_GET['star'] ?? '';
    $status = $_GET['status'] ?? ''; // 'pending' or 'approved'
    
    if ($raasi) {
        $sql .= " AND h.raasi = ?";
        $params[] = $raasi;
    }
    if ($star) {
        $sql .= " AND h.natchathiram = ?";
        $params[] = $star;
    }
    if ($status === 'pending') {
        $sql .= " AND u.is_approved = 0";
    } elseif ($status === 'approved') {
        $sql .= " AND u.is_approved = 1";
    }
    
    $sql .= " ORDER BY u.created_at DESC";
    
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    echo json_encode($stmt->fetchAll());
    
} elseif ($method === 'PUT' && $action === 'approve' && !empty($id)) {
    // $id here gives profile_id. Find user_id and approve
    $stmt = $pdo->prepare("SELECT user_id FROM profiles WHERE id = ?");
    $stmt->execute([$id]);
    $targetUserId = $stmt->fetchColumn();
    
    if ($targetUserId) {
        $stmt = $pdo->prepare("UPDATE users SET is_approved = 1 WHERE id = ?");
        $stmt->execute([$targetUserId]);
        echo json_encode(['message' => 'Profile approved successfully']);
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'Profile not found']);
    }

} elseif ($method === 'DELETE' && $action === 'profile' && !empty($id)) {
    
    $stmt = $pdo->prepare("SELECT user_id FROM profiles WHERE id = ?");
    $stmt->execute([$id]);
    $targetUserId = $stmt->fetchColumn();
    
    if ($targetUserId) {
        // Cascade delete will handle the rest if FKs are set correctly
        $stmt = $pdo->prepare("DELETE FROM users WHERE id = ?");
        $stmt->execute([$targetUserId]);
        echo json_encode(['message' => 'User deleted successfully']);
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'Profile not found']);
    }

} else {
    http_response_code(404);
    echo json_encode(['error' => 'Admin route not found']);
}
?>
