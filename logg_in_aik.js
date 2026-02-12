const email = document.getElementById("email");
const password = document.getElementById("password");
const formBox = document.getElementById("form-box");
const errorElement = document.getElementById("error");

// Auto-fill in email if the user logged in before
const savedEmail = localStorage.getItem("userEmail");
if (savedEmail) {
    email.value = savedEmail;
}

formBox.addEventListener("submit", (e) => {
    e.preventDefault();
    errorElement.innerText = ""; // Clear previous errors
    let messages = [];

    // Email validation
    if (email.value === "" || email.value == null) {
        messages.push("Skriv in din email");
    } else {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value)) {
            messages.push("Ange en giltig emailadress");
        }
    }

    // Password validation
    if (password.value === "" || password.value == null) {
        messages.push("Skriv in ditt password");
    } else {
        if (password.value.length < 6) {
            messages.push("Password måste vara minst 6 tecken");
        }
        if (password.value.length > 10) {
            messages.push("Password kan vara max 10 tecken");
        }
        if (password.value === "password") {
            messages.push("Password kan inte vara 'password'");
        }
    }

    if (messages.length > 0) {
        errorElement.innerText = messages.join("\n"); // Show all errors
    } else {
        localStorage.setItem("userEmail", email.value);
        window.location = "/menu.html";
    }
});


// / - Start of the regex pattern
// ^ - Start of the string
// [^\s@]+ - One or more characters that are NOT whitespace (\s) or @

// This is the part before the @ (like "user")


// @ - The literal @ symbol (required)
// [^\s@]+ - One or more characters that are NOT whitespace or @

// This is the domain name (like "gmail")


// \. - A literal dot/period (the \ escapes it because . has special meaning in regex)
// [^\s@]+ - One or more characters that are NOT whitespace or @

// This is the domain extension (like "com")


// $ - End of the string
// / - End of the regex pattern

// Something before the @
// An @ symbol
// Something after the @
// A dot (.)
// Something after the dot
// No spaces anywhere