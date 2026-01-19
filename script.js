/* SIMPLE FRONT-END LOGIN & CREATE ACCOUNT (localStorage) */

const form = document.querySelector("form");
const title = document.querySelector("h2");
const link = document.querySelector(".links a");

let isLogin = false;

// Toggle between Login & Create Account
link.addEventListener("click", (e) => {
    e.preventDefault();
    isLogin = !isLogin;

    title.textContent = isLogin ? "Login" : "Create Account";
    form.querySelector("button").textContent = isLogin ? "Login" : "Create Account";
    link.textContent = isLogin ? "Create Account" : "Login";

    // Hide extra fields on login
    document.querySelectorAll(".input-group").forEach((group, index) => {
        if (index > 1) group.style.display = isLogin ? "none" : "block";
    });
});

// Handle submit
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputs = form.querySelectorAll("input");
    const email = inputs[1].value;
    const password = inputs[inputs.length - 2].value;
    const confirmPassword = inputs[inputs.length - 1]?.value;

    if (!isLogin && password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    if (isLogin) {
        const savedUser = JSON.parse(localStorage.getItem("user"));
        if (!savedUser || savedUser.email !== email || savedUser.password !== password) {
            alert("Invalid login details");
            return;
        }
        alert("Login successful!");
    } else {
        localStorage.setItem("user", JSON.stringify({ email, password }));
        alert("Account created successfully!");
        isLogin = true;
        link.click();
    }

    form.reset();
});