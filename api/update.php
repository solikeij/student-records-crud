<?php
    // Member 4: Update feature
    //config
    require_once '../config/db.php';

    // Rule 1: only PUT is allowed
    if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
        respond(['success' => false, 'message' => 'Method not allowed'], 405);
    }

    $input  = getJsonInput();
    $id     = (int)($input['id'] ?? 0);
    $name   = trim($input['name'] ?? '');
    $course = trim($input['course'] ?? '');
    $year   = (int)($input['year_level'] ?? 0);

    // Rule 2: validate on the server
    if ($id <= 0 || $name === '' || $course === '' || $year < 1 || $year > 5) {
        respond(['success' => false, 'message' => 'Invalid input: all fields are required and year must be 1-5'], 400);
    }

    try {
        // Check existence first: rowCount() is 0 on an UPDATE that changes nothing,
        // so it can't reliably tell "not found" from "no change".
        $check = $pdo->prepare('SELECT id FROM students WHERE id = ?');
        $check->execute([$id]);
        if (!$check->fetch()) {
            respond(['success' => false, 'message' => 'Student not found'], 404);
        }

        // Rule 3: prepared statements only
        $stmt = $pdo->prepare('UPDATE students SET name = ?, course = ?, year_level = ? WHERE id = ?');
        $stmt->execute([$name, $course, $year, $id]);

        respond(['success' => true]);
    } catch (PDOException $e) {
        respond(['success' => false, 'message' => 'Database error'], 500);
}