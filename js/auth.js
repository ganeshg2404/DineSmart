
/* ==========================================
   PART 17.6 - DINESMART LIVE AUTHENTICATION
========================================== */

(() => {

    "use strict";

    const API = window.DINESMART_CONFIG.API_BASE_URL + "/auth";

    const get = id => document.getElementById(id);

    /* ======================================
       INITIALIZE LUCIDE ICONS
    ====================================== */

    function refreshIcons() {

        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }

    }

    refreshIcons();

    /* ======================================
       STATUS MESSAGES
    ====================================== */

    function showStatus(element, message, type = "") {

        if (!element) return;

        element.textContent = message;

        element.className =
            "auth-status show" +
            (type ? " " + type : "");

    }

    /* ======================================
       PASSWORD SHOW / HIDE
    ====================================== */

    document.querySelectorAll(".password-toggle")
        .forEach(button => {

            button.addEventListener("click", () => {

                const input = get(button.dataset.target);

                if (!input) return;

                const visible = input.type === "password";

                input.type = visible
                    ? "text"
                    : "password";

                button.setAttribute(
                    "aria-pressed",
                    String(visible)
                );

                button.setAttribute(
                    "aria-label",
                    visible
                        ? "Hide password"
                        : "Show password"
                );

                button.innerHTML = visible
                    ? '<i data-lucide="eye-off"></i>'
                    : '<i data-lucide="eye"></i>';

                refreshIcons();

            });

        });

    /* ======================================
       PASSWORD STRENGTH INDICATOR
    ====================================== */

    const registerPassword = get("registerPassword");

    const strengthText = get("strengthText");

    const strengthBars = document.querySelectorAll(
        ".password-strength span"
    );

    if (registerPassword && strengthText) {

        registerPassword.addEventListener("input", () => {

            const password = registerPassword.value;

            let score = 0;

            if (password.length >= 12) score++;

            if (password.length >= 16) score++;

            if (/[a-z]/.test(password) &&
                /[A-Z]/.test(password)) score++;

            if (/\d/.test(password) &&
                /[^a-zA-Z0-9]/.test(password)) score++;

            const colors = [
                "#273244",
                "#EF4444",
                "#F59E0B",
                "#84CC16",
                "#22C55E"
            ];

            strengthBars.forEach((bar, index) => {

                bar.style.background =
                    index < score
                        ? colors[score]
                        : "#273244";

            });

            if (password.length < 12) {

                strengthText.textContent =
                    "Use at least 12 characters.";

            } else if (score <= 2) {

                strengthText.textContent =
                    "Consider a longer, unique password.";

            } else {

                strengthText.textContent =
                    "Password meets length requirement.";

            }

            strengthText.style.color =
                colors[score];

        });

    }

    /* ======================================
       API REQUEST HELPER
    ====================================== */

    async function apiRequest(path, options = {}) {

        const controller = new AbortController();

        const timeout = setTimeout(
            () => controller.abort(),
            15000
        );

        try {

            const response = await fetch(path === "/dashboard/profile" ? window.DINESMART_CONFIG.API_BASE_URL + path : API + path, {

                ...options,

                credentials: "include",

                cache: "no-store",

                signal: controller.signal

            });

            const data = await response.json()
                .catch(() => null);

            if (!response.ok) {

                const error = new Error("Request failed");

                error.status = response.status;

                throw error;

            }

            return data;

        } finally {

            clearTimeout(timeout);

        }

    }

    /* ======================================
       CSRF TOKEN
    ====================================== */

    async function getCsrfToken() {

        const data = await apiRequest("/csrf");

        if (!data?.token || !data?.headerName) {

            throw new Error("CSRF token unavailable");

        }

        return data;

    }

    /* ======================================
       SECURE POST REQUEST
    ====================================== */

    async function postAuth(path, payload) {

        const csrf = await getCsrfToken();

        return apiRequest(path, {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

                [csrf.headerName]: csrf.token

            },

            body: JSON.stringify(payload)

        });

    }

    /* ======================================
       BUTTON LOADING STATE
    ====================================== */

    function setLoading(button, loading, message) {

        if (!button) return;

        if (loading) {

            button.dataset.originalContent =
                button.innerHTML;

            button.disabled = true;

            button.setAttribute("aria-busy", "true");

            button.innerHTML =
                '<span class="auth-spinner"></span>';

            button.append(
                document.createTextNode(message)
            );

        } else {

            button.disabled = false;

            button.removeAttribute("aria-busy");

            button.innerHTML =
                button.dataset.originalContent ||
                "Continue";

            refreshIcons();

        }

    }

    /* ======================================
       ERROR HANDLING
    ====================================== */

    function getErrorMessage(error) {

        switch (error.status) {

            case 400:
                return "Please check your form details.";

            case 401:
                return "Invalid email or password.";

            case 403:
                return "Security verification failed. Please retry.";

            case 409:
                return "Unable to register with this email. Try another email or login.";

            case 429:
                return "Too many requests. Please try again later.";

            case 500:
            case 503:
                return "Backend server error. Please try again.";

            default:

                if (error.name === "AbortError") {

                    return "Request timed out. Please try again.";

                }

                return "Unable to complete request. Check backend connection.";

        }

    }

    /* ======================================
       LOGIN FORM
    ====================================== */

    const loginForm = get("loginForm");

    const loginStatus = get("loginStatus");

    if (loginForm) {

        const submitButton = loginForm.querySelector(
            'button[type="submit"]'
        );

        let loginBusy = false;

        loginForm.addEventListener("submit", async event => {

            event.preventDefault();

            if (loginBusy) return;

            if (!loginForm.reportValidity()) return;

            const email = get("loginEmail")
                .value.trim().toLowerCase();

            const password = get("loginPassword").value;

            if (!email || !password) {

                showStatus(
                    loginStatus,
                    "Please enter your email and password.",
                    "error"
                );

                return;

            }

            loginBusy = true;

            let redirecting = false;

            setLoading(
                submitButton,
                true,
                "Signing in..."
            );

            showStatus(
                loginStatus,
                "Verifying your account..."
            );

            try {

                const result = await postAuth("/login", {

                    email,

                    password

                });

                if (!result?.success) {

                    throw new Error("Login failed");

                }

                // VERIFY SERVER-SIDE SESSION

                const currentUser = await 
                apiRequest("/dashboard/profile");

                if (!currentUser?.success) {

                    throw new Error("Session verification failed");

                }

                loginForm.reset();

                showStatus(

                    loginStatus,

                    "Welcome, " + currentUser.fullName +
                    "! Login successful.",

                    "success"

                );

                redirecting = true;

                // TEMPORARY DEMO DASHBOARD REDIRECT

                setTimeout(() => {

                    window.location.replace("dashboard.html");

                }, 1000);

            } catch (error) {

                showStatus(

                    loginStatus,

                    getErrorMessage(error),

                    "error"

                );

            } finally {

                if (!redirecting) {

                    loginBusy = false;

                    setLoading(submitButton, false);

                }

            }

        });

        /* REGISTRATION SUCCESS MESSAGE */

        const params = new URLSearchParams(
            window.location.search
        );

        if (params.get("registered") === "true") {

            showStatus(

                loginStatus,

                "Account created successfully. Please login.",

                "success"

            );

        }

    }

    /* ======================================
       REGISTRATION FORM
    ====================================== */

    const registerForm = get("registerForm");

    const registerStatus = get("registerStatus");

    if (registerForm) {

        const submitButton = registerForm.querySelector(
            'button[type="submit"]'
        );

        let registerBusy = false;

        registerForm.addEventListener(
            "submit",
            async event => {

                event.preventDefault();

                if (registerBusy) return;

                if (!registerForm.reportValidity()) return;

                const fullName =
                    get("ownerName").value.trim();

                const restaurantName =
                    get("restaurantName").value.trim();

                const email =
                    get("registerEmail")
                        .value.trim().toLowerCase();

                const password =
                    get("registerPassword").value;

                const confirmPassword =
                    get("confirmPassword").value;

                if (!fullName || !restaurantName || !email) {

                    showStatus(

                        registerStatus,

                        "Please complete all required fields.",

                        "error"

                    );

                    return;

                }

                if (password.length < 12) {

                    showStatus(

                        registerStatus,

                        "Password must contain at least 12 characters.",

                        "error"

                    );

                    return;

                }

                if (
                    new TextEncoder().encode(password)
                        .length > 72
                ) {

                    showStatus(

                        registerStatus,

                        "Password exceeds the maximum supported length.",

                        "error"

                    );

                    return;

                }

                if (password !== confirmPassword) {

                    showStatus(

                        registerStatus,

                        "Passwords do not match.",

                        "error"

                    );

                    return;

                }

                registerBusy = true;

                let redirecting = false;

                setLoading(

                    submitButton,

                    true,

                    "Creating account..."

                );

                showStatus(

                    registerStatus,

                    "Registering your restaurant account..."

                );

                try {

                    const result = await postAuth(

                        "/register",

                        {

                            fullName,

                            restaurantName,

                            email,

                            password

                        }

                    );

                    if (!result?.success) {

                        throw new Error("Registration failed");

                    }

                    registerForm.reset();

                    showStatus(

                        registerStatus,

                        "Account created successfully! Redirecting to login...",

                        "success"

                    );

                    redirecting = true;

                    setTimeout(() => {

                        window.location.replace(
                            "login.html?registered=true"
                        );

                    }, 1500);

                } catch (error) {

                    showStatus(

                        registerStatus,

                        getErrorMessage(error),

                        "error"

                    );

                } finally {

                    if (!redirecting) {

                        registerBusy = false;

                        setLoading(submitButton, false);

                    }

                }

            }

        );

    }

    /* ======================================
       FORGOT PASSWORD - UPCOMING FEATURE
    ====================================== */

    const forgotPassword = get("forgotPassword");

    if (forgotPassword) {

        forgotPassword.addEventListener("click", () => {

            showStatus(

                loginStatus,

                "Password recovery is not available in this demo yet."

            );

        });

    }

/* ==========================================
   PART 17.7.7
   AUTOMATIC LOGIN REDIRECTION
========================================== */

async function checkExistingOwnerSession() {

    const loginForm =
        document.getElementById("loginForm");

    // Only execute on login page

    if (!loginForm) return;

    const controller = new AbortController();

    const timeout = setTimeout(() => {

        controller.abort();

    }, 10000);

    try {

        const response = await fetch(

            window.DINESMART_CONFIG.API_BASE_URL + "/dashboard/profile",

            {

                method: "GET",

                credentials: "include",

                cache: "no-store",

                signal: controller.signal

            }

        );

        if (!response.ok) return;

        const user = await response.json();

        if (

            user.success === true &&

            user.role === "OWNER"

        ) {

            window.location.replace(
                "dashboard.html"
            );

        }

    } catch (error) {

        // Backend unavailable:
        // Keep the login form accessible.

    } finally {

        clearTimeout(timeout);

    }

}


/* ==========================================
   INITIAL SESSION CHECK
========================================== */

/* ==========================================
   LOGOUT SUCCESS MESSAGE
========================================== */

const logoutParams = new URLSearchParams(

    window.location.search

);

const logoutStatusElement =

    document.getElementById("loginStatus");

if (

    logoutParams.get("logout") === "true" &&

    logoutStatusElement

) {

    logoutStatusElement.textContent =

        "You have been logged out successfully.";

    logoutStatusElement.className =

        "auth-status show success";

    window.history.replaceState(

        null,

        "",

        "login.html"

    );

}

checkExistingOwnerSession();

/* ==========================================
   END OF AUTOMATIC LOGIN REDIRECTION
========================================== */


})();
