
// Get Employee Data from Local Storage

function getEmployees() {
    try {
        const employees = JSON.parse(localStorage.getItem("employees")) || [];
        return Array.isArray(employees) ? employees : [];
    } catch (error) {
        console.error("Unable to read employee data:", error);
        return [];
    }
}

// Save Employee Data to Local Storage

function saveEmployees(employees) {
    localStorage.setItem("employees", JSON.stringify(employees));
}


// 1. EMPLOYEE REGISTRATION AND EDITING

const employeeForm = document.getElementById("employeeForm");

if (employeeForm) {

    const urlParams = new URLSearchParams(window.location.search);
    const editId = urlParams.get("id");

    const employees = getEmployees();

    const employeeToEdit = editId
        ? employees.find(function(emp) {
            return emp.employeeId === editId;
        })
        : null;

    if (editId && !employeeToEdit) {

        alert("Employee not found!");
        window.location.replace("view-employees.html");

    } else {

        if (employeeToEdit) {

            document.getElementById("employeeId").value = employeeToEdit.employeeId;
            document.getElementById("employeeName").value = employeeToEdit.employeeName;
            document.getElementById("employeeEmail").value = employeeToEdit.employeeEmail;
            document.getElementById("employeePhone").value = employeeToEdit.employeePhone;
            document.getElementById("employeeDepartment").value = employeeToEdit.employeeDepartment;
            document.getElementById("employeePosition").value = employeeToEdit.employeePosition;

            document.getElementById("employeeId").readOnly = true;

            document.querySelector(".form-container h1").textContent = "Edit Employee";

            employeeForm.querySelector("button[type='submit']").textContent = "Update Employee";

        }

        employeeForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const employeeId = document.getElementById("employeeId").value.trim();
            const employeeName = document.getElementById("employeeName").value.trim();
            const employeeEmail = document.getElementById("employeeEmail").value.trim();
            const employeePhone = document.getElementById("employeePhone").value.trim();
            const employeeDepartment = document.getElementById("employeeDepartment").value;
            const employeePosition = document.getElementById("employeePosition").value.trim();

            const employees = getEmployees();

            const newEmployee = {
                employeeId: employeeId,
                employeeName: employeeName,
                employeeEmail: employeeEmail,
                employeePhone: employeePhone,
                employeeDepartment: employeeDepartment,
                employeePosition: employeePosition
            };

            if (editId) {

                const employeeIndex = employees.findIndex(function(emp) {
                    return emp.employeeId === editId;
                });

                if (employeeIndex === -1) {
                    alert("Employee not found!");
                    return;
                }

                employees[employeeIndex] = newEmployee;

                saveEmployees(employees);

                alert("Employee details updated successfully!");

                window.location.href = "view-employees.html";

            } else {

                const existingEmployee = employees.find(function(emp) {
                    return emp.employeeId === employeeId;
                });

                if (existingEmployee) {
                    alert("Employee ID already exists!");
                    return;
                }

                employees.push(newEmployee);

                saveEmployees(employees);

                alert("Employee registered successfully!");

                employeeForm.reset();

            }

        });

    }
}


// 2. VIEW EMPLOYEE RECORDS, SEARCH AND DELETE

const employeeTableBody = document.getElementById("employeeTableBody");

if (employeeTableBody) {

    const searchInput = document.getElementById("searchEmployee");

    const emptyMessage = document.getElementById("emptyMessage");

    function displayEmployees(employeeList) {

        employeeTableBody.innerHTML = "";

        if (employeeList.length === 0) {

            if (emptyMessage) {
                emptyMessage.textContent = "No employees found.";
            }

            return;

        }

        if (emptyMessage) {
            emptyMessage.textContent = "";
        }

        employeeList.forEach(function(employee) {

            const row = document.createElement("tr");

            const idCell = document.createElement("td");
            idCell.textContent = employee.employeeId;

            const nameCell = document.createElement("td");
            nameCell.textContent = employee.employeeName;

            const emailCell = document.createElement("td");
            emailCell.textContent = employee.employeeEmail;

            const departmentCell = document.createElement("td");
            departmentCell.textContent = employee.employeeDepartment;

            const actionCell = document.createElement("td");

            // View Button

            const viewLink = document.createElement("a");

            viewLink.href =
                "employee-profile.html?id=" +
                encodeURIComponent(employee.employeeId);

            viewLink.textContent = "View";

            // Edit Button

            const editLink = document.createElement("a");

            editLink.href =
                "add-employee.html?id=" +
                encodeURIComponent(employee.employeeId);

            editLink.textContent = "Edit";

            // Delete Button

            const deleteButton = document.createElement("button");

            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";

            deleteButton.addEventListener("click", function() {

                const confirmation = confirm(
                    "Are you sure you want to delete this employee?"
                );

                if (confirmation) {

                    const employees = getEmployees();

                    const updatedEmployees = employees.filter(function(emp) {
                        return emp.employeeId !== employee.employeeId;
                    });

                    saveEmployees(updatedEmployees);

                    filterEmployees();

                    alert("Employee deleted successfully!");

                }

            });

            // Add Buttons to Action Column

            actionCell.appendChild(viewLink);
            actionCell.appendChild(document.createTextNode(" | "));
            actionCell.appendChild(editLink);
            actionCell.appendChild(document.createTextNode(" | "));
            actionCell.appendChild(deleteButton);

            // Add Columns to Table Row

            row.appendChild(idCell);
            row.appendChild(nameCell);
            row.appendChild(emailCell);
            row.appendChild(departmentCell);
            row.appendChild(actionCell);

            employeeTableBody.appendChild(row);

        });

    }


    // Search Employees

    function filterEmployees() {

        const employees = getEmployees();

        const searchText = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        const filteredEmployees = employees.filter(function(employee) {

            return (
                String(employee.employeeId || "").toLowerCase().includes(searchText) ||
                String(employee.employeeName || "").toLowerCase().includes(searchText) ||
                String(employee.employeeDepartment || "").toLowerCase().includes(searchText)
            );

        });

        displayEmployees(filteredEmployees);

    }

    if (searchInput) {

        searchInput.addEventListener("input", filterEmployees);

    }

    filterEmployees();

}


// 3. EMPLOYEE PROFILE

const employeeProfile = document.getElementById("employeeProfile");

if (employeeProfile) {

    const urlParams = new URLSearchParams(window.location.search);

    const employeeId = urlParams.get("id");

    const employees = getEmployees();

    const employee = employees.find(function(emp) {
        return emp.employeeId === employeeId;
    });

    employeeProfile.innerHTML = "";

    if (employee) {

        const details = [
            ["Employee ID", employee.employeeId],
            ["Employee Name", employee.employeeName],
            ["Email", employee.employeeEmail],
            ["Phone Number", employee.employeePhone],
            ["Department", employee.employeeDepartment],
            ["Position", employee.employeePosition]
        ];

        details.forEach(function(detail) {

            const paragraph = document.createElement("p");

            const label = document.createElement("strong");
            label.textContent = detail[0];

            const value = document.createElement("span");
            value.textContent = detail[1] || "-";

            paragraph.appendChild(label);
            paragraph.appendChild(value);

            employeeProfile.appendChild(paragraph);

        });

    } else {

        employeeProfile.textContent = "Employee not found.";

    }

}

/* Attendance Page */

.attendance-container {
    max-width: 750px;
    margin: 40px auto;
    padding: 30px;
    text-align: center;
}

.attendance-container h1 {
    color: #173b70;
    margin-bottom: 25px;
}

.attendance-card {
    background-color: white;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.attendance-card h2 {
    color: #173b70;
    margin-bottom: 15px;
}

#attendanceStatus {
    color: #2164b5;
    margin: 25px 0;
}

.attendance-details {
    background-color: #f5f7fc;
    padding: 15px;
    border-radius: 6px;
    margin-bottom: 25px;
}

.attendance-details p {
    margin: 12px 0;
}

.attendance-buttons {
    display: flex;
    justify-content: center;
    gap: 15px;
}

.attendance-buttons button {
    background-color: #2164b5;
    color: white;
    border: none;
    padding: 12px 25px;
    border-radius: 5px;
    cursor: pointer;
}

.attendance-buttons button:hover {
    background-color: #173b70;
}

#attendanceMessage {
    margin-top: 20px;
}

@media (max-width: 600px) {
    .attendance-container {
        margin: 20px 12px;
        padding: 15px;
    }

    .attendance-buttons {
        flex-direction: column;
    }
}
