<?php

$host = 'db';
$dbname = 'testdb';
$username = 'user';
$password = 'pass';
$port = '3306';

try {

    $pdo = new PDO(
        "mysql:host=$host;port=$port;dbname=$dbname;charset=utf8mb4",
        $username,
        $password
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

} catch (PDOException $e) {

    error_log($e->getMessage());

    respond([
        'success' => false,
        'message' => 'Database connection failed'
    ], 500);
}

function respond($data, $statusCode = 200) {

    http_response_code($statusCode);
    header('Content-Type: application/json');

    echo json_encode($data);
    exit;
}