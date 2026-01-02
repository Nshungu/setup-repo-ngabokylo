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
const addPhoneBtn = document.getElementById("addPhone");
const phoneContainer = document.getElementById("phoneContainer");

addPhoneBtn.addEventListener("click", () => {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Extra Phone Number";
    phoneContainer.appendChild(input);
});
email.addEventListener("input", () => {
    if (!email.value.includes("@")) {
        email.nextElementSibling.textContent = "Invalid email format";
    } else {
        email.nextElementSibling.textContent = "";
    }
});
