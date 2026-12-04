// Member 4 - Update feature
// The js of the update feature
function enterEditMode() {
  document.getElementById("save-btn").textContent = "Update Student";
  document.getElementById("cancel-btn").hidden = false;
}

function exitEditMode() {
  document.getElementById("student-id").value = "";
  document.getElementById("save-btn").textContent = "Add Student";
  document.getElementById("cancel-btn").hidden = true;
}

// Called by the Edit button in Member 3's table rows
function startEdit(id) {
  const student = students.find(s => Number(s.id) === Number(id));
  if (!student) return;

  document.getElementById("student-id").value = student.id;
  document.getElementById("name").value = student.name;
  document.getElementById("course").value = student.course;
  document.getElementById("year").value = student.year_level;
  enterEditMode();
}

// Called by Member 2's submit listener when #student-id has a value
async function updateStudent(id, data) {
  const result = await apiRequest("update.php", "PUT", { id, ...data });

  if (!result.success) {
    alert(result.message || "Update failed");
    return result;
  }

  if (typeof resetForm === "function") resetForm(); // Member 2's function
  document.getElementById("student-form").reset();
  exitEditMode();
  renderTable(); // Member 3's function
  return result;
}

document.getElementById("cancel-btn").addEventListener("click", () => {
  document.getElementById("student-form").reset();
  exitEditMode();
});