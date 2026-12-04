// Member 2: Create feature

// Send a POST request to create.php and refresh the table
async function addStudent(student) {
    const result = await apiRequest("create.php", "POST", student);

    if (!result.success) {
        alert(result.message || "Failed to add student.");
        return;
    }

    resetForm();
    if (typeof renderTable === "function") {
        renderTable();
    }
}

// Clear all form fields and reset the buttons back to Add mode
function resetForm() {
    document.getElementById("student-form").reset();
    document.getElementById("student-id").value = "";
    document.getElementById("save-btn").textContent = "Add Student";
    document.getElementById("cancel-btn").hidden = true;
}

// Listen for form submission (handles both Add and Update modes)
document.getElementById("student-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("student-id").value.trim();
    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const year_level = parseInt(document.getElementById("year").value, 10);

    // Client-side validation
    if (!name || !course) {
        alert("Name and course are required.");
        return;
    }

    if (isNaN(year_level) || year_level < 1 || year_level > 5) {
        alert("Year level must be between 1 and 5.");
        return;
    }

    const data = { name, course, year_level };

    if (id) {
        // Edit mode: hand off to Member 4's updateStudent function
        if (typeof updateStudent === "function") {
            await updateStudent(id, data);
        }
    } else {
        // Create mode: add a new student
        await addStudent(data);
    }
});