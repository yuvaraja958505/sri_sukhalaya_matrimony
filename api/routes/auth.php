<?php
// /api/routes/auth.php
if ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if ($action === 'register') {
        $email = $data['email'] ?? '';
        $phone = $data['phone'] ?? '';
        $password = $data['password'] ?? '';
        
        if (!$email || !$phone || !$password) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing required fields']);
            exit;
        }
        
        $passwordHash = password_hash($password, PASSWORD_DEFAULT);
        
        try {
            // Insert User
            $stmt = $pdo->prepare("INSERT INTO users (email, phone, password_hash) VALUES (?, ?, ?)");
            $stmt->execute([$email, $phone, $passwordHash]);
            $userId = $pdo->lastInsertId();
            
            // Insert Empty Profile
            $stmt = $pdo->prepare("INSERT INTO profiles (user_id, serial_no) VALUES (?, ?)");
            $serial_no = 'SSM' . str_pad($userId, 6, "0", STR_PAD_LEFT);
            $stmt->execute([$userId, $serial_no]);
            $profileId = $pdo->lastInsertId();
            
            // Insert Empty Horoscope
            $stmt = $pdo->prepare("INSERT INTO horoscopes (profile_id) VALUES (?)");
            $stmt->execute([$profileId]);
            
            // Generate JWT
            $token = jwt_encode(['user_id' => $userId, 'role' => 'user']);
            
            echo json_encode([
                'message' => 'Registration successful',
                'token' => $token,
                'user' => [
                    'id' => $userId,
                    'email' => $email,
                    'role' => 'user',
                    'is_approved' => 0
                ]
            ]);
            
        } catch (PDOException $e) {
            if ($e->getCode() == 23000) {
                http_response_code(400);
                echo json_encode(['error' => 'Email or phone already exists']);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Registration failed: ' . $e->getMessage()]);
            }
        }
    } elseif ($action === 'login') {
        $login = $data['email'] ?? $data['phone'] ?? '';
        $password = $data['password'] ?? '';
        
        $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? OR phone = ?");
        $stmt->execute([$login, $login]);
        $user = $stmt->fetch();
        
        if ($user && password_verify($password, $user['password_hash'])) {
            $token = jwt_encode(['user_id' => $user['id'], 'role' => $user['role']]);
            echo json_encode([
                'message' => 'Login successful',
                'token' => $token,
                'user' => [
                    'id' => $user['id'],
                    'email' => $user['email'],
                    'role' => $user['role'],
                    'is_approved' => $user['is_approved']
                ]
            ]);
        } else {
            http_response_code(401);
            echo json_encode(['error' => 'Invalid credentials']);
        }
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'Auth route not found']);
    }
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method Not Allowed']);
}
?>
