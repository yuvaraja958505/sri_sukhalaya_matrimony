<?php
$host = 'localhost';
$username = 'root';
$password = '';

try {
    // Connect to MySQL server
    $pdo = new PDO("mysql:host=$host", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Create database if not exists
    $dbname = 'sri_sukhalaya_matrimony';
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$dbname` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `$dbname`");

    // 1. users table
    $pdo->exec("CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        phone VARCHAR(20) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        role ENUM('user','admin') DEFAULT 'user',
        is_approved BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )");

    // 2. profiles table
    $pdo->exec("CREATE TABLE IF NOT EXISTS profiles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        serial_no VARCHAR(20) UNIQUE,
        gothram VARCHAR(100),
        vamsam VARCHAR(100),
        name VARCHAR(100),
        age INT,
        height VARCHAR(20),
        education VARCHAR(100),
        job_title VARCHAR(100),
        income_per_month VARCHAR(50),
        income_per_year VARCHAR(50),
        father_name VARCHAR(100),
        mother_name VARCHAR(100),
        family_name VARCHAR(100),
        photo VARCHAR(255),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )");

    // 3. siblings table
    $pdo->exec("CREATE TABLE IF NOT EXISTS siblings (
        id INT AUTO_INCREMENT PRIMARY KEY,
        profile_id INT NOT NULL,
        name VARCHAR(100),
        age INT,
        gender ENUM('ஆண்','பெண்', 'Male', 'Female'),
        is_married ENUM('திருமணம் ஆனவர்','இல்லை', 'Yes', 'No'),
        FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    )");

    // 4. horoscopes table
    $pdo->exec("CREATE TABLE IF NOT EXISTS horoscopes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        profile_id INT NOT NULL,
        birth_place VARCHAR(100),
        birth_date DATE,
        birth_time VARCHAR(20),
        am_pm ENUM('AM', 'PM'),
        lagnam VARCHAR(50),
        natchathiram VARCHAR(100),
        raasi VARCHAR(100),
        amcham VARCHAR(100),
        direction VARCHAR(50),
        year INT,
        month INT,
        day INT,
        expectations TEXT,
        expecting_places TEXT,
        avoid_vamsams TEXT,
        rasi_chart JSON,
        amcham_chart JSON,
        FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    )");

    // 5. interests table
    $pdo->exec("CREATE TABLE IF NOT EXISTS interests (
        id INT AUTO_INCREMENT PRIMARY KEY,
        from_user_id INT NOT NULL,
        to_user_id INT NOT NULL,
        status ENUM('pending','accepted','rejected') DEFAULT 'pending',
        sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (from_user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (to_user_id) REFERENCES users(id) ON DELETE CASCADE
    )");

    // Create an admin user by default
    $admin_email = 'admin@srisukhalayam.com';
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM users WHERE email = ?");
    $stmt->execute([$admin_email]);
    if ($stmt->fetchColumn() == 0) {
        $admin_password_hash = password_hash('admin123', PASSWORD_DEFAULT);
        $stmt = $pdo->prepare("INSERT INTO users (email, phone, password_hash, role, is_approved) VALUES (?, '0000000000', ?, 'admin', true)");
        $stmt->execute([$admin_email, $admin_password_hash]);
        echo "Default admin user created: admin@srisukhalayam.com / admin123\n";
    }

    echo "Database setup completed successfully.\n";

} catch (PDOException $e) {
    die("DB Connection failed: " . $e->getMessage());
}
?>
