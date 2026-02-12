const email = document.getElementById("email");
const password = document.getElementById("password");
const formBox = document.getElementById("form-box");
const errorElement = document.getElementById("error");
const emailLabel = document.querySelector('label[for="email"]');
const passwordLabel = document.querySelector('label[for="password"]');

// Auto-fill in email if the user logged in before
const savedEmail = localStorage.getItem("userEmail");
if (savedEmail) {
    email.value = savedEmail;
}

formBox.addEventListener("submit", (e) => {
    e.preventDefault();
    errorElement.innerText = ""; // Clear previous errors

    let isEmailValid = false;
    let isPasswordValid = false;

    // Email validation
    if (email.value === "" || email.value == null) {
        email.placeholder = "Skriv in din email";
        email.style.borderColor = "red";
        emailLabel.classList.add("hidden");
    } else {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value)) {
            email.value = "";
            email.placeholder = "Ange en giltig emailadress";
            email.style.borderColor = "red";
            emailLabel.classList.add("hidden");
        } else {
            email.style.borderColor = "green";
            emailLabel.classList.remove("hidden");
            isEmailValid = true;
        }
    }

    // Password validation
    if (password.value === "" || password.value == null) {
        password.placeholder = "Skriv in ditt lösenord";
        password.style.borderColor = "red";
        passwordLabel.classList.add("hidden");
    } else if (password.value.length < 6) {
        password.value = "";
        password.placeholder = "Lösenordet måste vara minst 6 tecken";
        password.style.borderColor = "red";
        passwordLabel.classList.add("hidden");
    } else if (password.value.length > 10) {
        password.value = "";
        password.placeholder = "Lösenordet får vara max 10 tecken";
        password.style.borderColor = "red";
        passwordLabel.classList.add("hidden");
    } else {
        password.style.borderColor = "green";
        passwordLabel.classList.remove("hidden");
        isPasswordValid = true;
    }

    // If both are valid, save email and redirect
    if (isEmailValid && isPasswordValid) {
        localStorage.setItem("userEmail", email.value);
        window.location.href = "menu.html";
    }
});

// Show labels again when user starts typing
email.addEventListener("focus", () => {
    if (email.style.borderColor === "red") {
        email.style.borderColor = "";
        email.placeholder = " ";
        emailLabel.classList.remove("hidden");
    }
});

password.addEventListener("focus", () => {
    if (password.style.borderColor === "red") {
        password.style.borderColor = "";
        password.placeholder = " ";
        passwordLabel.classList.remove("hidden");
    }
});