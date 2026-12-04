<?php
    // Member 5: Delete feature
    require_once '../config/db.php';

    // Rule 1: only DELETE is allowed
    if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
        respond(['success' => false, 'message' => 'Method not allowed'], 405);
    }

    $input = getJsonInput();
    $id    = (int)($input['id'] ?? 0);

    // Rule 2: validate on the server
    if ($id <= 0) {
        respond(['success' => false, 'message' => 'Invalid id'], 400);
    }

    try {
        // Rule 3: prepared statements only
        $stmt = $pdo->prepare('DELETE FROM students WHERE id = ?');
        $stmt->execute([$id]);

        // For DELETE, rowCount() is 0 only when no row matched the id
        if ($stmt->rowCount() === 0) {
            respond(['success' => false, 'message' => 'Student not found'], 404);
        }

        respond(['success' => true]);
    } catch (PDOException $e) {
        respond(['success' => false, 'message' => 'Database error'], 500);
    }