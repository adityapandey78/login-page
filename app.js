const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email-input");
const passwordInput = document.getElementById("password-input");

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // console.log(email.value);
    // console.log(password.value);
    const email = emailInput.value;
    const password = passwordInput.value;

    console.log(email, password);
    validatePassword(email, password);
});

validationErrors = {
    email: "Success",
    password: "Success",
};
function validatePassword(email, password) {
    const emailPattern =
        /^(?=.{4,})[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordPattern = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{4,}$/;

    if (emailPattern.test(email)) {
        validationErrors.email = "Success";
    } else {
        validationErrors.email = "Enter a valid email";
    }

    if (passwordPattern.test(password)) {
        validationErrors.password = "Success";
    } else {
        validationErrors.password =
            "Password requires >3 chars, 1 uppercase, 1 symbol, and 1 digit.";
    }

    console.log(validationErrors.email);
    console.log(validationErrors.password);

    printErrors();
}

function printErrors() {
    const emailErr = document.getElementById("emailError");
    const passwordErr = document.getElementById("passwordError");

    if (validationErrors.email !== "Success") {
        emailErr.classList.add("login-form__input--error");
        emailErr.textContent = validationErrors.email;
    } else {
        emailErr.classList.remove("login-form__input--error");
    }
    if (validationErrors.password !== "Success") {
        passwordErr.classList.add("login-form__input--error");
        passwordErr.textContent = validationErrors.password;
    } else {
        passwordErr.classList.remove("login-form__input--error");
    }
    // emailErr.classList.toggle('login-form__input--error', validationErrors.email !== "Success");
    // passwordErr.classList.toggle('login-form__input--error', validationErrors.password !== "Success");

    if (
        validationErrors.email === "Success" &&
        validationErrors.password === "Success"
    ) {
        emailInput.value = "";
        passwordInput.value = "";
        alert("Log in Successful!");
    }
}
