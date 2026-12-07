
const API_URL = "https://task-management-app-lake-five.vercel.app/api/auth";
// Display messages on the page
function showMessage(message, isSuccess = false) {
    const messageElement = document.getElementById("message");

    if (messageElement) {
        messageElement.textContent = message;
        messageElement.style.color = isSuccess ? "green" : "red";
    }
}

// USER REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const button = registerForm.querySelector("button");
        button.disabled = true;
        button.textContent = "Registering...";

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Registration failed.");
            }

            showMessage(
                "Registration successful! Please login.",
                true
            );

            registerForm.reset();

        } catch (error) {
            showMessage(error.message);

        } finally {
            button.disabled = false;
            button.textContent = "Create Account";
        }
    });
}

// USER LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const button = loginForm.querySelector("button");
        button.disabled = true;
        button.textContent = "Logging in...";

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed.");
            }

            // Store login information for this browser tab
            sessionStorage.setItem("token", data.token);
            sessionStorage.setItem("user", JSON.stringify(data.user));

            showMessage("Login successful! Opening dashboard...", true);

            window.location.href = "dashboard.html";

        } catch (error) {
            showMessage(error.message);

        } finally {
            button.disabled = false;
            button.textContent = "Login";
        }
    });
}
