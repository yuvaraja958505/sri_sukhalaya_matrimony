<?php
// /api/routes/upload.php
$user = authenticate();
$userId = $user['user_id'];

if ($method === 'POST' && isset($_FILES['photo'])) {
    
    // Create uploads dir
    $uploadDir = __DIR__ . '/../../uploads/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0755, true);
    }
    
    $file = $_FILES['photo'];
    $ext = pathinfo($file['name'], PATHINFO_EXTENSION);
    
    $allowed = ['jpg', 'jpeg', 'png', 'gif'];
    if (!in_array(strtolower($ext), $allowed)) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid file format. JPG, PNG, GIF only.']);
        exit;
    }
    
    // Generate unique name
    $newFileName = 'user_' . $userId . '_' . time() . '.' . $ext;
    $dest = $uploadDir . $newFileName;
    
    if (move_uploaded_file($file['tmp_name'], $dest)) {
        $photoUrl = '/uploads/' . $newFileName;
        
        // Update profile
        $stmt = $pdo->prepare("UPDATE profiles SET photo = ? WHERE user_id = ?");
        $stmt->execute([$photoUrl, $userId]);
        
        echo json_encode([
            'message' => 'Photo uploaded successfully',
            'photoUrl' => $photoUrl
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to save file']);
    }
} else {
    http_response_code(400);
    echo json_encode(['error' => 'No file uploaded or wrong method']);
}
?>
