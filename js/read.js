


// Store student records
let students = [];


async function renderTable(search = "") {

    const tbody = document.querySelector("#student-table tbody");

    try {

        // Request student records from PHP
        const result = await apiRequest(
            "read.php?search=" + encodeURIComponent(search)
        );

        // Check if request was unsuccessful
        if (!result.success) {
            tbody.textContent = result.message || "Failed to load records.";
            return;
        }

        // Store retrieved student records
        students = Array.isArray(result.data) ? result.data : [];


        // Clear existing table rows
        tbody.replaceChildren();

        // Check if there are no student records
        if (students.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 4;
            cell.textContent = "No records yet";

            row.appendChild(cell);
            tbody.appendChild(row);

            return;
        }

        // Loop through all student records
        students.forEach(student => {

            const row = document.createElement("tr");

            // Student Name
            const nameCell = document.createElement("td");
            nameCell.textContent = student.name;

            // Student Course
            const courseCell = document.createElement("td");
            courseCell.textContent = student.course;

            // Student Year Level
            const yearCell = document.createElement("td");
            yearCell.textContent = student.year_level;

            // Action Buttons
            const actionsCell = document.createElement("td");




            const editButton = document.createElement("button");

            editButton.textContent = "Edit";
            editButton.type = "button";

            editButton.addEventListener("click", function () {

                if (typeof startEdit === "function") {
                    startEdit(student.id);
                } else {
                    console.error("Update feature is not yet loaded.");
                }

            });


 
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", function () {

                if (typeof deleteStudent === "function") {
                    deleteStudent(student.id);
                } else {
                    console.error("Delete feature is not yet loaded.");
                }

            });


            // Add buttons to actions column
            actionsCell.appendChild(editButton);
            actionsCell.appendChild(deleteButton);


            // Add all cells to the row
            row.appendChild(nameCell);
            row.appendChild(courseCell);
            row.appendChild(yearCell);
            row.appendChild(actionsCell);


            // Add row to the table
            tbody.appendChild(row);

        });

    } catch (error) {

        console.error("Error loading student records:", error);

        tbody.textContent = "Unable to load student records.";

    }

}



document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.querySelector("#search");

    // Search whenever the user types
    searchInput.addEventListener("input", function () {

        renderTable(this.value);

    });

    // Load all student records when page opens
    renderTable();

});
