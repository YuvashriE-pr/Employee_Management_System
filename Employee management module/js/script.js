
const protectedPages = [
    "dashboard.html",
    "add-employee.html",
    "view-employees.html",
    "employee-profile.html",
    "mark-attendance.html"
];

function checkUserSession() {

    const currentPage = window.location.pathname.split("/").pop();

    if (
        protectedPages.includes(currentPage) &&
        sessionStorage.getItem("loggedIn") !== "true"
    ) {
        window.location.replace("login.html");
    }
}

document.addEventListener("DOMContentLoaded", function () {

    checkUserSession();

    const logoutButton = document.getElementById("logoutBtn");

    if (logoutButton) {

        logoutButton.addEventListener("click", function () {

            sessionStorage.removeItem("loggedIn");

            window.location.replace("login.html");

        });

    }

});

window.addEventListener("pageshow", function () {
    checkUserSession();
});
