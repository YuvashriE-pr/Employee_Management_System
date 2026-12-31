
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("message");

    if (email === "" || password === "") {

        message.textContent = "Please fill in all fields.";
        message.style.color = "red";

    } else {

        message.textContent = "Form validation successful!";
        message.style.color = "green";

    }

});
