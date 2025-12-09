// static/mainapp/js/auth.js

// -------- CSRF helper (for Django) ----------
// Reads the csrftoken cookie set by Django
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let cookie of cookies) {
            cookie = cookie.trim();
            if (cookie.startsWith(name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

const csrftoken = getCookie("csrftoken");

// ---------- Signup handler ----------
const signupForm = document.getElementById("signup-form");
if (signupForm) {
    signupForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const username = document.getElementById("signup-username").value.trim();
        const email = document.getElementById("signup-email").value.trim();
        const password = document.getElementById("signup-password").value.trim();
        const messageBox = document.getElementById("signup-message");

        // basic check
        if (!username || !email || !password) {
            showMessage(messageBox, "Please fill all fields.", "danger");
            return;
        }

        try {
            const response = await fetch("/user/signup/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": csrftoken
                },
                body: JSON.stringify({
                    username: username,
                    email: email,
                    password: password
                })
            });

            const data = await response.json().catch(() => ({}));

            if (response.ok) {
                showMessage(messageBox, "Signup successful! Redirecting to login...", "success");
                // optional delay then redirect
                setTimeout(() => {
                    window.location.href = "/login/";
                }, 1000);
            } else {
                // DRF usually returns {detail: "..."} or field errors
                const errorText = data.detail || JSON.stringify(data);
                showMessage(messageBox, `Signup failed: ${errorText}`, "danger");
            }
        } catch (err) {
            console.error(err);
            showMessage(messageBox, "Something went wrong. Please try again.", "danger");
        }
    });
}

// ---------- Login handler ----------
const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const username = document.getElementById("login-username").value.trim();
        const password = document.getElementById("login-password").value.trim();
        const messageBox = document.getElementById("login-message");

        if (!username || !password) {
            showMessage(messageBox, "Please enter username and password.", "danger");
            return;
        }

        try {
            const response = await fetch("/user/login/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": csrftoken
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const data = await response.json().catch(() => ({}));

            if (response.ok) {
                // If your API returns JWT tokens, store them
                if (data.access) {
                    localStorage.setItem("accessToken", data.access);
                }
                if (data.refresh) {
                    localStorage.setItem("refreshToken", data.refresh);
                }

                showMessage(messageBox, "Login successful! 🎉", "success");

                // redirect to home/dashboard later
                setTimeout(() => {
                    window.location.href = "/"; // change to /dashboard/ when you have it
                }, 1000);
            } else {
                const errorText = data.detail || "Invalid credentials.";
                showMessage(messageBox, `Login failed: ${errorText}`, "danger");
            }
        } catch (err) {
            console.error(err);
            showMessage(messageBox, "Something went wrong. Please try again.", "danger");
        }
    });
}

// ---------- Helper to show messages ----------
function showMessage(box, text, type) {
    if (!box) return;
    box.textContent = text;
    box.className = "alert alert-" + type; // 'alert alert-success' etc.
}
