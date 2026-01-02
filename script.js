const form = document.getElementById("regForm");
const email = document.getElementById("email");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;

    document.querySelectorAll(".error").forEach(err => err.textContent = "");

    if (email.value === "" || !email.value.includes("@")) {
        email.nextElementSibling.textContent = "Enter a valid email";
        valid = false;
    }

    if (valid) {
        alert("Registration successful!");
        form.reset();
    }
});
