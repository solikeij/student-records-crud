<?php
// Member 3: READ FEATURE

require_once '../config/db.php';

// Only allow GET requests
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond([
        'success' => false,
        'message' => 'Method not allowed'
    ], 405);
}

try {
    // Get search keyword
    $search = isset($_GET['search'])
    ? trim($_GET['search'])
    : '';

    if ($search !== '') {

        // Search by name or course
        $stmt = $pdo->prepare(
            "SELECT id, name, course, year_level
             FROM students
             WHERE name LIKE ? OR course LIKE ?
             ORDER BY name ASC"
        );

        $keyword = "%" . $search . "%";
        $stmt->execute([$keyword, $keyword]);

    } else {

        // Get all students
        $stmt = $pdo->prepare(
            "SELECT id, name, course, year_level
             FROM students
             ORDER BY name ASC"
        );

        $stmt->execute();
    }

    $students = $stmt->fetchAll(PDO::FETCH_ASSOC);

    respond([
        'success' => true,
        'data' => $students
    ]);

} catch (PDOException $e) {

    error_log($e->getMessage());

    respond([
        'success' => false,
        'message' => 'Failed to retrieve student records'
    ], 500);
}