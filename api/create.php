<?php
// Member 2: Create feature
require_once '../config/db.php';

// 1. Allow POST requests only
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

// 2. Read JSON data sent from JavaScript
$input = getJsonInput();
$name = trim($input['name'] ?? '');
$course = trim($input['course'] ?? '');
$year_level = filter_var($input['year_level'] ?? null, FILTER_VALIDATE_INT);

// 3. Validate inputs on the server
if ($name === '' || $course === '') {
    respond(['success' => false, 'message' => 'Name and course are required.'], 400);
}

if ($year_level === false || $year_level < 1 || $year_level > 5) {
    respond(['success' => false, 'message' => 'Year level must be between 1 and 5.'], 400);
}

// 4. Insert into MySQL using a prepared statement
try {
    $stmt = $pdo->prepare('INSERT INTO students (name, course, year_level) VALUES (?, ?, ?)');
    $stmt->execute([$name, $course, $year_level]);

    respond([
        'success' => true,
        'id' => $pdo->lastInsertId()
    ], 201);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error while adding student.'], 500);
}