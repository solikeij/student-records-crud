// Member 5 - Delete feature

// Called by the Delete button in Member 3's table rows
async function deleteStudent(id) {
  if (!confirm("Delete this student?")) return;

  const result = await apiRequest("delete.php", "DELETE", { id });

  if (!result.success) {
    alert(result.message || "Delete failed");
    return result;
  }

  renderTable(); // Member 3's function
  return result;
}