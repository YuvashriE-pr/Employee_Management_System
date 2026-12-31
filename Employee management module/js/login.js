
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    if (!loginForm) return;

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const usernameField =
            document.getElementById("username") ||
            document.getElementById("email");

        const passwordField = document.getElementById("password");

        const message =
            document.getElementById("loginMessage") ||
            document.getElementById("message");

        if (!usernameField || !passwordField || !message) {
            console.error("Login HTML elements are missing.");
            return;
        }

        const username = usernameField.value.trim();
        const password = passwordField.value;

        if (username === "admin" && password === "admin123") {

            sessionStorage.setItem("loggedIn", "true");

            window.location.href = "dashboard.html";

        } else {

            message.textContent = "Invalid username or password";
            message.style.color = "red";

        }

    });

});
