
/* ==========================================
   DINESMART - OWNER DASHBOARD
   PART 17.7.4 - SESSION VERIFICATION
========================================== */

(() => {

    "use strict";


    /* ======================================
       1. API CONFIGURATION
    ====================================== */

    const API = window.DINESMART_CONFIG.API_BASE_URL;

    const SESSION_CHECK_INTERVAL = 30000;

    let currentOwner = null;

    let sessionChecking = false;
    let logoutInProgress = false;


    /* ======================================
       2. DOM ELEMENTS
    ====================================== */

    const get = id => document.getElementById(id);

    const dashboardLoader = get("dashboardLoader");

    const dashboardLoaderText =
        get("dashboardLoaderText");

    const ownerDashboard = get("ownerDashboard");

    const ownerConnection = get("ownerConnection");

    const ownerConnectionText =
        get("ownerConnectionText");

    const ownerStatusMessage =
        get("ownerStatusMessage");

    const ownerSidebar = get("ownerSidebar");

    const sidebarOverlay = get("sidebarOverlay");

    const menuToggle = get("dashboardMenuToggle");

    if (!dashboardLoader || !ownerDashboard) {

        return;

    }


    /* ======================================
       3. LUCIDE ICONS
    ====================================== */

    function refreshIcons() {

        if (typeof lucide !== "undefined") {

            lucide.createIcons();

        }

    }


    /* ======================================
       4. API REQUEST HELPER
    ====================================== */

    async function apiRequest(path, options = {}) {

        const controller = new AbortController();

        const timeout = setTimeout(() => {

            controller.abort();

        }, 10000);

        try {

            const response = await fetch(

                API + path,

                {

                    ...options,

                    credentials: "include",

                    cache: "no-store",

                    signal: controller.signal

                }

            );

            const data = await response.json()
                .catch(() => null);

            if (!response.ok) {

                const error = new Error(
                    "API request failed"
                );

                error.status = response.status;

                throw error;

            }

            return data;

        } finally {

            clearTimeout(timeout);

        }

    }


    /* ======================================
       5. CONNECTION STATUS
    ====================================== */

    function setConnectionStatus(status, message) {

        if (!ownerConnection ||
            !ownerConnectionText) return;

        ownerConnection.classList.remove(

            "online",

            "offline"

        );

        if (status) {

            ownerConnection.classList.add(status);

        }

        ownerConnectionText.textContent = message;

    }


    /* ======================================
       6. DASHBOARD STATUS MESSAGE
    ====================================== */

    function showStatus(message, type = "") {

        if (!ownerStatusMessage) return;

        ownerStatusMessage.textContent = message;

        ownerStatusMessage.className =
            "owner-status-message" +
            (type ? " " + type : "");

        ownerStatusMessage.hidden = false;

    }

    function clearStatus() {

        if (!ownerStatusMessage) return;

        ownerStatusMessage.textContent = "";

        ownerStatusMessage.hidden = true;

    }


    /* ======================================
       7. SHOW LOADING SCREEN
    ====================================== */

    function showLoader(message) {

        closeSidebar();

        ownerDashboard.hidden = true;

        dashboardLoader.hidden = false;

        if (dashboardLoaderText) {

            dashboardLoaderText.textContent =
                message;

        }

    }


    /* ======================================
       8. SHOW DASHBOARD
    ====================================== */

    function showDashboard() {

        dashboardLoader.hidden = true;

        ownerDashboard.hidden = false;

        refreshIcons();

    }


    /* ======================================
       9. REDIRECT TO LOGIN
    ====================================== */

    function redirectToLogin(reason = "required") {

        currentOwner = null;

        showLoader("Redirecting to login...");

        window.location.replace(

            "login.html?session=" +
            encodeURIComponent(reason)

        );

    }


/* ======================================
   OWNER PROFILE INTEGRATION
   PART 17.7.5
====================================== */

function setProfileText(id, value) {

    const element = get(id);

    if (element) {

        element.textContent = value;

    }

}


/* ======================================
   GENERATE OWNER INITIALS
====================================== */

function getOwnerInitials(fullName) {

    const names = String(fullName || "")
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    if (names.length === 0) {

        return "OW";

    }

    if (names.length === 1) {

        return Array.from(names[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();

    }

    return (

        Array.from(names[0])[0] +

        Array.from(names[names.length - 1])[0]

    ).toUpperCase();

}


/* ======================================
   FORMAT ACCOUNT ROLE
====================================== */

function formatOwnerRole(role) {

    const roles = {

        OWNER: "Restaurant Owner",

        ADMIN: "Administrator",

        STAFF: "Restaurant Staff"

    };

    return roles[role] || "Account";

}


/* ======================================
   RENDER ACTUAL OWNER PROFILE
====================================== */

function renderOwnerProfile(user) {

    if (!user) return;


    // OWNER INFORMATION

    const fullName =
        String(user.fullName || "").trim()
        || "Owner";

    const restaurantName =
        String(user.restaurantName || "").trim()
        || "Restaurant";

    const email =
        String(user.email || "").trim()
        || "Email unavailable";

    const role = formatOwnerRole(user.role);

    const initials = getOwnerInitials(fullName);


    // WELCOME MESSAGE

    setProfileText(

        "welcomeOwnerName",

        fullName

    );


    // SIDEBAR RESTAURANT NAME

    setProfileText(

        "sidebarRestaurantName",

        restaurantName

    );


    // TOPBAR OWNER NAME

    setProfileText(

        "topbarOwnerName",

        fullName

    );


    // TOPBAR OWNER ROLE

    setProfileText(

        "topbarOwnerRole",

        role

    );


    // OWNER AVATAR

    setProfileText(

        "ownerAvatar",

        initials

    );


    // RESTAURANT OVERVIEW NAME

    setProfileText(

        "dashboardRestaurantName",

        restaurantName

    );


    // REGISTERED EMAIL

    setProfileText(

        "dashboardOwnerEmail",

        email

    );


    // ACCOUNT ROLE

    setProfileText(

        "dashboardOwnerRole",

        role

    );


    // AUTHENTICATED ACCOUNT STATUS

    setProfileText(

        "accountStatusText",

        "Authenticated Account"

    );


    // BROWSER TAB TITLE

    document.title =

        restaurantName + " | DineSmart Dashboard";

}

/* ======================================
   END OF OWNER PROFILE INTEGRATION
====================================== */

    /* ======================================
       10. VERIFY AUTHENTICATED SESSION
    ====================================== */

    async function verifySession() {

        if (sessionChecking || logoutInProgress) return;

        sessionChecking = true;

        try {

            const user = await apiRequest("/dashboard/profile");
            if (logoutInProgress) return;

            if (!user || user.success !== true) {

                redirectToLogin("required");

                return;

            }

            if (user.role !== "OWNER") {

                currentOwner = null;

                showLoader(
                    "This dashboard requires an owner account."
                );

                return;

            }

            currentOwner = user;

            renderOwnerProfile(currentOwner);

            setConnectionStatus(

                "online",

                "Authenticated"

            );

            clearStatus();

            showDashboard();

        } catch (error) {
            if (logoutInProgress) return;

            currentOwner = null;

            if (error.status === 401) {

                redirectToLogin("expired");

                return;

            }

            if (error.status === 403) {

                showLoader(
                    "Access denied. Owner permission required."
                );

                return;

            }

            setConnectionStatus(

                "offline",

                "Disconnected"

            );

            if (error.name === "AbortError") {

                showLoader(
                    "Connection timed out. Retrying automatically..."
                );

            } else {

                showLoader(
                    "Unable to connect to DineSmart backend. Retrying..."
                );

            }

        } finally {

            sessionChecking = false;

        }

    }


    /* ======================================
       11. DASHBOARD DATE
    ====================================== */

    function updateDashboardDate() {

        const dateElement = get("dashboardDate");

        if (!dateElement) return;

        const today = new Date();

        dateElement.textContent =
            today.toLocaleDateString("en-IN", {

                weekday: "short",

                day: "numeric",

                month: "short",

                year: "numeric"

            });

    }


    /* ======================================
       12. FOOTER YEAR
    ====================================== */

    function updateFooterYear() {

        const footerYear = get("ownerFooterYear");

        if (footerYear) {

            footerYear.textContent =
                new Date().getFullYear();

        }

    }


    /* ======================================
       13. MOBILE SIDEBAR OPEN
    ====================================== */

    function openSidebar() {

        if (!ownerSidebar ||
            !sidebarOverlay ||
            !menuToggle) return;

        if (window.innerWidth > 1024) return;

        ownerSidebar.classList.add("open");

        sidebarOverlay.hidden = false;

        document.body.classList.add(
            "sidebar-open"
        );

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

    }


    /* ======================================
       14. MOBILE SIDEBAR CLOSE
    ====================================== */

    function closeSidebar() {

        if (!ownerSidebar ||
            !sidebarOverlay ||
            !menuToggle) return;

        ownerSidebar.classList.remove("open");

        sidebarOverlay.hidden = true;

        document.body.classList.remove(
            "sidebar-open"
        );

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }


    /* ======================================
       15. MOBILE SIDEBAR EVENTS
    ====================================== */

    if (menuToggle) {

        menuToggle.addEventListener("click", () => {

            if (ownerSidebar?.classList.contains("open")) {

                closeSidebar();

            } else {

                openSidebar();

            }

        });

    }

    if (sidebarOverlay) {

        sidebarOverlay.addEventListener(

            "click",

            closeSidebar

        );

    }

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            if (ownerSidebar?.classList.contains("open")) {

                closeSidebar();

                menuToggle?.focus();

            }

        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 1024) {

            closeSidebar();

        }

    });

    document.querySelectorAll(".owner-nav-item")
        .forEach(item => {

            item.addEventListener("click", () => {

                if (!item.disabled) {

                    closeSidebar();

                }

            });

        });


    /* ======================================
       16. AUTOMATIC SESSION MONITORING
    ====================================== */

    setInterval(() => {

        if (!document.hidden) {

            verifySession();

            updateDashboardDate();

        }

    }, SESSION_CHECK_INTERVAL);


    /* ======================================
       17. TAB VISIBILITY CHECK
    ====================================== */

    document.addEventListener(

        "visibilitychange",

        () => {

            if (!document.hidden) {

                verifySession();

            }

        }

    );


    /* ======================================
       18. NETWORK CONNECTION EVENTS
    ====================================== */

    window.addEventListener("online", () => {

        verifySession();

    });

    window.addEventListener("offline", () => {

        currentOwner = null;

        setConnectionStatus(

            "offline",

            "Network unavailable"

        );

        showLoader(

            "Network connection unavailable. Waiting for connection..."

        );

    });


    /* ======================================
       19. BROWSER BACK / FORWARD CHECK
    ====================================== */

    window.addEventListener("pageshow", event => {

        if (event.persisted) {

            showLoader("Verifying your session...");

            verifySession();

        }

    });


    /* ======================================
       20. INITIALIZE DASHBOARD
    ====================================== */
    
/* ==========================================
   PART 17.7.8
   SECURE LOGOUT FUNCTIONALITY
========================================== */

const ownerLogoutButton = get("ownerLogout");


/* ==========================================
   CLEAR OWNER PROFILE
========================================== */

function clearOwnerProfile() {

    currentOwner = null;

    const profileIds = [

        "welcomeOwnerName",

        "sidebarRestaurantName",

        "topbarOwnerName",

        "topbarOwnerRole",

        "ownerAvatar",

        "dashboardRestaurantName",

        "dashboardOwnerEmail",

        "dashboardOwnerRole",

        "accountStatusText"

    ];

    profileIds.forEach(id => {

        const element = get(id);

        if (element) {

            element.textContent = "--";

        }

    });

    document.title = "DineSmart Dashboard";

}


/* ==========================================
   GET CSRF SECURITY TOKEN
========================================== */

async function getLogoutCsrfToken() {

    const csrf = await apiRequest("/auth/csrf");

    if (

        !csrf ||

        !csrf.token ||

        !csrf.headerName

    ) {

        throw new Error(
            "Unable to retrieve security token"
        );

    }

    return csrf;

}


/* ==========================================
   COMPLETE LOGOUT REDIRECTION
========================================== */

function finishLogout() {

    clearOwnerProfile();

    showLoader("Redirecting to login...");

    window.location.replace(
        "login.html?logout=true"
    );

}


/* ==========================================
   SECURE LOGOUT
========================================== */

async function logoutOwner() {

    if (logoutInProgress) return;


    // CONFIRM LOGOUT

    const confirmed = window.confirm(

        "Are you sure you want to logout from DineSmart?"

    );

    if (!confirmed) return;


    logoutInProgress = true;

    let redirecting = false;

    if (ownerLogoutButton) {

        ownerLogoutButton.disabled = true;

    }

    closeSidebar();

    showLoader("Signing out securely...");


    try {

        // GET FRESH CSRF TOKEN

        const csrf = await getLogoutCsrfToken();


        // SEND LOGOUT REQUEST

        await apiRequest(

            "/auth/logout",

            {

                method: "POST",

                headers: {

                    [csrf.headerName]: csrf.token

                }

            }

        );


        // VERIFY SESSION WAS INVALIDATED

        try {

            await apiRequest("/auth/me");

            throw new Error(
                "Session is still active"
            );

        } catch (verificationError) {

            if (verificationError.status !== 401) {

                throw verificationError;

            }

        }


        // LOGOUT SUCCESSFUL

        redirecting = true;

        finishLogout();


    } catch (error) {

        // CHECK WHETHER SESSION ALREADY EXPIRED

        try {

            await apiRequest("/auth/me");

        } catch (sessionError) {

            if (sessionError.status === 401) {

                redirecting = true;

                finishLogout();

                return;

            }

        }


        // LOGOUT COULD NOT BE CONFIRMED

        clearOwnerProfile();

        showLoader(

            "Logout could not be confirmed. " +
            "Please check the backend connection."

        );

        window.alert(

            "Unable to confirm logout. " +
            "Please reconnect and try again."

        );

    } finally {

        if (!redirecting) {

            logoutInProgress = false;

            if (ownerLogoutButton) {

                ownerLogoutButton.disabled = false;

            }

            verifySession();

        }

    }

}


/* ==========================================
   LOGOUT BUTTON EVENT
========================================== */

if (ownerLogoutButton) {

    ownerLogoutButton.addEventListener(

        "click",

        logoutOwner

    );

}

/* ==========================================
   END OF SECURE LOGOUT
========================================== */

    function initDashboard() {

        refreshIcons();

        updateDashboardDate();

        updateFooterYear();

        showLoader("Verifying your session...");

        verifySession();

    }

    initDashboard();


})();

/* ==========================================
   END OF SESSION VERIFICATION
========================================== */

/* ==========================================
   PART 18.3 - RESTAURANT PROFILE
========================================== */

(function () {

    "use strict";

    const API = window.DINESMART_CONFIG.API_BASE_URL;

    const get = id => document.getElementById(id);

    const form = get("restaurantProfileForm");

    const saveButton = get("rpSaveButton");

    const status = get("rpStatus");

    if (!form || !saveButton || !status) return;

    let busy = false;

    let profileLoaded = false;


    /* STATUS MESSAGE */

    function showStatus(message, type = "") {

        status.textContent = message;

        status.className =
            "rp-status" + (type ? " " + type : "");

    }


    /* API REQUEST */

    async function request(path, options = {}) {

        const controller = new AbortController();

        const timeout = setTimeout(
            () => controller.abort(),
            10000
        );

        try {

            const response = await fetch(API + path, {

                ...options,

                credentials: "include",

                cache: "no-store",

                signal: controller.signal

            });

            const data = await response.json()
                .catch(() => null);

            if (!response.ok) {

                const error = new Error(
                    "Request failed"
                );

                error.status = response.status;

                throw error;

            }

            return data;

        } finally {

            clearTimeout(timeout);

        }

    }


    /* DISPLAY RESTAURANT DATA */

    function renderProfile(restaurant) {

        get("rpName").value =
            restaurant.name || "";

        get("rpDescription").value =
            restaurant.description || "";

        get("rpCity").value =
            restaurant.city || "";

        get("rpCuisine").value =
            restaurant.cuisine || "";

        get("rpOpen").value =
            String(restaurant.open);


        [
            "sidebarRestaurantName",
            "dashboardRestaurantName"

        ].forEach(id => {

            const element = get(id);

            if (element) {

                element.textContent =
                    restaurant.name;

            }

        });

    }


    /* LOAD RESTAURANT PROFILE */

    async function loadProfile() {

        if (busy) return;

        busy = true;

        profileLoaded = false;

        saveButton.disabled = true;

        try {

            const restaurant = await request(
                "/owner/restaurant"
            );

            if (!restaurant ||
                restaurant.success !== true) {

                throw new Error("Invalid response");

            }

            renderProfile(restaurant);

            profileLoaded = true;

            showStatus(
                "Restaurant profile loaded.",
                "success"
            );

        } catch (error) {

            if (error.status === 401) {

                showStatus(
                    "Please login again.",
                    "error"
                );

            } else {

                showStatus(
                    "Unable to load restaurant profile. Refresh the page to retry.",
                    "error"
                );

            }

        } finally {

            busy = false;

            saveButton.disabled = !profileLoaded;

        }

    }


    /* SAVE RESTAURANT PROFILE */

    form.addEventListener("submit", async event => {

        event.preventDefault();

        if (busy || !profileLoaded) return;

        if (!form.reportValidity()) return;


        const payload = {

            name: get("rpName").value.trim(),

            description:
                get("rpDescription").value.trim(),

            city: get("rpCity").value.trim(),

            cuisine: get("rpCuisine").value.trim(),

            open: get("rpOpen").value === "true"

        };


        if (!payload.name ||
            !payload.description ||
            !payload.city ||
            !payload.cuisine) {

            showStatus(
                "Please complete all fields.",
                "error"
            );

            return;

        }


        busy = true;

        saveButton.disabled = true;

        showStatus("Saving restaurant profile...");


        try {

            const csrf = await request(
                "/auth/csrf"
            );

            if (!csrf ||
                !csrf.headerName ||
                !csrf.token) {

                throw new Error(
                    "Security token unavailable"
                );

            }


            const updated = await request(
                "/owner/restaurant",
                {

                    method: "PUT",

                    headers: {

                        "Content-Type": "application/json",

                        [csrf.headerName]: csrf.token

                    },

                    body: JSON.stringify(payload)

                }
            );


            if (!updated ||
                updated.success !== true) {

                throw new Error("Invalid response");

            }

            renderProfile(updated);

            showStatus(
                "Restaurant profile updated successfully!",
                "success"
            );

        } catch (error) {

            if (error.status === 401) {

                profileLoaded = false;

                showStatus(
                    "Session expired. Please login again.",
                    "error"
                );

            } else if (error.status === 403) {

                showStatus(
                    "Access denied or security token expired.",
                    "error"
                );

            } else if (error.status === 400) {

                showStatus(
                    "Please check your restaurant details.",
                    "error"
                );

            } else {

                showStatus(
                    "Unable to save changes. Please try again.",
                    "error"
                );

            }

        } finally {

            busy = false;

            saveButton.disabled = !profileLoaded;

        }

    });


    loadProfile();

})();

/* =====================================
   PART 18.4 - MENU MANAGEMENT
===================================== */

(function () {

    "use strict";

    const API = window.DINESMART_CONFIG.API_BASE_URL;

    const get = id => document.getElementById(id);

    const section = get("menuManagement");

    if (!section) return;

    const modal = get("mmModal");
    const form = get("mmForm");
    const saveButton = get("mmSave");

    let items = [];
    let editingId = null;
    let busy = false;
    let loaded = false;

    get("mmAdd").disabled = true;

    async function request(path, options = {}) {

        const controller = new AbortController();

        const timeout = setTimeout(
            () => controller.abort(), 10000
        );

        try {

            const response = await fetch(API + path, {
                ...options,
                credentials: "include",
                cache: "no-store",
                signal: controller.signal
            });

            if (!response.ok) {

                const error = new Error("Request failed");

                error.status = response.status;

                throw error;
            }

            if (response.status === 204) return null;

            return await response.json();

        } finally {

            clearTimeout(timeout);
        }
    }

    async function mutate(path, method, body) {

        const csrf = await request("/auth/csrf");

        if (!csrf?.headerName || !csrf?.token) {
            throw new Error("Security token unavailable");
        }

        const options = {
            method,
            headers: {
                [csrf.headerName]: csrf.token
            }
        };

        if (body !== undefined) {

            options.headers["Content-Type"] =
                "application/json";

            options.body = JSON.stringify(body);
        }

        return request(path, options);
    }

    function create(tag, className, text) {

        const element = document.createElement(tag);

        if (className) element.className = className;

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }

    function setStatus(message) {

        get("mmStatus").textContent = message;
    }

    function errorMessage(error) {

        if (error.status === 401) {
            return "Session expired. Please login again.";
        }

        if (error.status === 403) {
            return "Access denied or security token expired.";
        }

        if (error.status === 400) {
            return "Please check your food item details.";
        }

        return "Request failed. Please try again.";
    }

    function renderItems() {

        get("mmTotal").textContent = items.length;

        get("mmAvailable").textContent =
            items.filter(item => item.available).length;

        get("mmUnavailable").textContent =
            items.filter(item => !item.available).length;

        const search = get("mmSearch")
            .value.trim().toLowerCase();

        const filtered = items.filter(item =>
            item.name.toLowerCase().includes(search) ||
            item.category.toLowerCase().includes(search)
        );

        const list = get("mmList");

        list.replaceChildren();

        if (!filtered.length) {

            list.appendChild(
                create(
                    "p", "",
                    items.length
                        ? "No matching food items."
                        : "No food items yet. Add your first item."
                )
            );

            return;
        }

        filtered.forEach(item => {

            const card = create("article", "mm-item");

            const info = create("div", "mm-item-info");

            info.appendChild(
                create("h3", "", item.name)
            );

            info.appendChild(
                create(
                    "p", "",
                    `${item.category} · ₹${Number(item.price).toFixed(2)}`
                )
            );

            info.appendChild(
                create("p", "", item.description)
            );

            info.appendChild(
                create(
                    "p", "",
                    item.vegetarian
                        ? "Vegetarian"
                        : "Non-Vegetarian"
                )
            );

            info.appendChild(
                create(
                    "span",
                    item.available
                        ? "mm-available"
                        : "mm-unavailable",
                    item.available
                        ? "Available"
                        : "Unavailable"
                )
            );

            const actions = create("div", "mm-actions");

            const edit = create(
                "button", "mm-secondary", "Edit"
            );

            edit.type = "button";

            edit.addEventListener("click", () => {
                if (!busy) openEditor(item);
            });

            const remove = create(
                "button", "mm-delete", "Delete"
            );

            remove.type = "button";

            remove.addEventListener("click", () => {
                deleteItem(item);
            });

            actions.append(edit, remove);

            card.append(info, actions);

            list.appendChild(card);
        });
    }

    async function loadItems() {

        try {

            const result = await request("/owner/menu");

            if (!Array.isArray(result)) {
                throw new Error("Invalid menu response");
            }

            items = result;

            loaded = true;

            renderItems();

            get("mmAdd").disabled = false;

            setStatus("Menu loaded successfully.");

            return true;

        } catch (error) {

            loaded = false;

            items = [];

            renderItems();

            get("mmAdd").disabled = true;

            setStatus(errorMessage(error));

            return false;
        }
    }

    function openEditor(item = null) {

        if (busy || !loaded) return;

        form.reset();

        editingId = item ? item.id : null;

        get("mmTitle").textContent =
            item ? "Edit Food Item" : "Add Food Item";

        get("mmName").value = item?.name || "";

        get("mmDescription").value =
            item?.description || "";

        get("mmPrice").value = item?.price ?? "";

        get("mmCategory").value = item?.category || "";

        get("mmVegetarian").value =
            String(item?.vegetarian ?? true);

        get("mmItemAvailable").value =
            String(item?.available ?? true);

        get("mmFormStatus").textContent = "";

        modal.showModal();
    }

    get("mmAdd").addEventListener("click", () => {
        openEditor();
    });

    get("mmClose").addEventListener("click", () => {

        if (!busy) modal.close();
    });

    modal.addEventListener("cancel", event => {

        if (busy) event.preventDefault();
    });

    get("mmSearch").addEventListener(
        "input", renderItems
    );

    form.addEventListener("submit", async event => {

        event.preventDefault();

        if (busy || !loaded || !form.reportValidity()) {
            return;
        }

        const payload = {

            name: get("mmName").value.trim(),

            description:
                get("mmDescription").value.trim(),

            price: Number(get("mmPrice").value),

            category: get("mmCategory").value.trim(),

            vegetarian:
                get("mmVegetarian").value === "true",

            available:
                get("mmItemAvailable").value === "true"
        };

        if (!payload.name ||
            !payload.description ||
            !payload.category ||
            !Number.isFinite(payload.price) ||
            payload.price <= 0) {

            get("mmFormStatus").textContent =
                "Please complete all fields correctly.";

            return;
        }

        busy = true;

        saveButton.disabled = true;

        get("mmFormStatus").textContent = "Saving...";

        try {

            const path = editingId === null
                ? "/owner/menu"
                : `/owner/menu/${editingId}`;

            const method = editingId === null
                ? "POST"
                : "PUT";

            await mutate(path, method, payload);

            modal.close();

            if (await loadItems()) {

                setStatus("Food item saved successfully.");

            } else {

                setStatus(
                    "Item saved, but refresh failed. Reload the page."
                );
            }

        } catch (error) {

            get("mmFormStatus").textContent =
                errorMessage(error);

        } finally {

            busy = false;

            saveButton.disabled = false;
        }
    });

    async function deleteItem(item) {

        if (busy || !loaded) return;

        if (!window.confirm(
            `Delete ${item.name} from your menu?`
        )) return;

        busy = true;

        try {

            await mutate(
                `/owner/menu/${item.id}`, "DELETE"
            );

            if (await loadItems()) {

                setStatus("Food item deleted successfully.");

            } else {

                setStatus(
                    "Item deleted, but refresh failed. Reload the page."
                );
            }

        } catch (error) {

            setStatus(errorMessage(error));

        } finally {

            busy = false;
        }
    }

    loadItems();

})();

/* PART 19 - TABLE QR GENERATOR */

(function () {

    "use strict";

    const get = id => document.getElementById(id);

    const generateButton = get("generateQR");

    if (!generateButton) return;

    const output = get("qrOutput");
    const downloadButton = get("downloadQR");
    const menuLink = get("qrMenuLink");

    let restaurantId = null;
    let generatedTable = null;

    generateButton.addEventListener("click", async () => {

        const table = Number(
            get("qrTableNumber").value
        );

        if (!Number.isInteger(table) ||
            table < 1 || table > 100) {

            get("qrStatus").textContent =
                "Enter a table number between 1 and 100.";

            return;
        }

        generateButton.disabled = true;

        output.replaceChildren();

        menuLink.hidden = true;

        downloadButton.hidden = true;

        get("qrStatus").textContent =
            "Generating QR code...";

        try {

            const response = await fetch(
                window.DINESMART_CONFIG.API_BASE_URL + "/owner/restaurant",
                {
                    credentials: "include",
                    cache: "no-store"
                }
            );

            if (!response.ok) {
                throw new Error("Restaurant unavailable");
            }

            const restaurant = await response.json();

            restaurantId = restaurant.restaurantId;

            generatedTable = table;

            const url = new URL(
                "customer.html",
                window.location.href
            );

            url.searchParams.set(
                "restaurant", restaurantId
            );

            url.searchParams.set("table", table);

            if (typeof QRCode === "undefined") {
                throw new Error("QR library unavailable");
            }

            new QRCode(output, {
                text: url.href,
                width: 220,
                height: 220,
                colorDark: "#000000",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.M
            });

            menuLink.href = url.href;

            menuLink.hidden = false;

            downloadButton.hidden = false;

            get("qrStatus").textContent =
                `QR code generated for Table ${table}.`;

        } catch (error) {

            get("qrStatus").textContent =
                "Unable to generate QR code. Check login and connection.";

        } finally {

            generateButton.disabled = false;
        }
    });

    downloadButton.addEventListener("click", () => {

        const canvas = output.querySelector("canvas");

        if (!canvas) return;

        const link = document.createElement("a");

        link.download =
            `DineSmart-${restaurantId}-Table-${generatedTable}.png`;

        link.href = canvas.toDataURL("image/png");

        link.click();
    });

})();

/* =====================================
   PART 20 - LIVE RESTAURANT OPERATIONS
===================================== */

(function () {

    "use strict";

    const API = window.DINESMART_CONFIG.API_BASE_URL;

    const get = id => document.getElementById(id);

    if (!get("liveOperations")) return;

    let busy = false;
    let revenueChart = null;

    const nextStatus = {
        NEW: "PREPARING",
        PREPARING: "READY",
        READY: "SERVED"
    };

    const buttonLabels = {
        NEW: "Start Preparing",
        PREPARING: "Mark Ready",
        READY: "Mark Served"
    };

    const money = value =>
        Number(value || 0).toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });

    function create(tag, className, text) {

        const element = document.createElement(tag);

        if (className) element.className = className;

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }

    function setConnection(message, type = "") {

        const element = get("loConnection");

        element.textContent = message;

        element.className = type;
    }

    async function request(path, options = {}) {

        const controller = new AbortController();

        const timeout = setTimeout(
            () => controller.abort(), 10000
        );

        try {

            const response = await fetch(API + path, {

                ...options,

                credentials: "include",

                cache: "no-store",

                signal: controller.signal
            });

            if (!response.ok) {

                const error = new Error("Request failed");

                error.status = response.status;

                throw error;
            }

            return await response.json();

        } finally {

            clearTimeout(timeout);
        }
    }

    function renderStatistics(data) {

        get("loRevenue").textContent =
            money(data.totalRevenue);

        get("loTotalOrders").textContent =
            data.totalOrders;

        get("loMenuItems").textContent =
            data.menuItems;

        get("loActiveOrders").textContent =
            data.activeOrders;

        get("loNewCount").textContent =
            data.newOrders;

        get("loPreparingCount").textContent =
            data.preparingOrders;

        get("loReadyCount").textContent =
            data.readyOrders;

        get("loServedCount").textContent =
            data.servedOrders;

        renderChart(data.weeklyRevenue || []);
    }

    function renderChart(data) {

        if (typeof Chart === "undefined") return;

        const labels = data.map(item => {

            return new Date(
                item.date + "T00:00:00"
            ).toLocaleDateString("en-IN", {
                weekday: "short",
                day: "numeric"
            });
        });

        const values = data.map(item =>
            Number(item.revenue)
        );

        if (revenueChart) {

            revenueChart.data.labels = labels;

            revenueChart.data.datasets[0].data =
                values;

            revenueChart.update("none");

            return;
        }

        revenueChart = new Chart(
            get("loRevenueChart"), {

                type: "line",

                data: {
                    labels,

                    datasets: [{
                        label: "Completed Order Revenue",
                        data: values,
                        borderColor: "#f5b942",
                        backgroundColor:
                            "rgba(245,185,66,0.10)",
                        fill: true,
                        tension: 0.35,
                        pointRadius: 4
                    }]
                },

                options: {

                    responsive: true,

                    maintainAspectRatio: false,

                    animation: false,

                    plugins: {

                        legend: {
                            labels: {
                                color: "#9ca3af"
                            }
                        }
                    },

                    scales: {

                        x: {
                            ticks: {
                                color: "#9ca3af"
                            },
                            grid: {
                                color: "#293344"
                            }
                        },

                        y: {
                            beginAtZero: true,

                            ticks: {
                                color: "#9ca3af",

                                callback: value =>
                                    "₹" + value
                            },

                            grid: {
                                color: "#293344"
                            }
                        }
                    }
                }
            }
        );
    }

    function createOrderCard(order) {

        const card = create("article", "lo-order");

        card.append(

            create("h4", "", `Order #${order.id}`),

            create(
                "p", "",
                `Table No. ${order.tableNumber}`
            ),

            create(
                "p", "",
                new Date(order.createdAt)
                    .toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit"
                    })
            )
        );

        const items = create("ul");

        order.items.forEach(item => {

            items.appendChild(
                create(
                    "li", "",
                    `${item.name} × ${item.quantity}`
                )
            );
        });

        card.appendChild(items);

        card.appendChild(
            create("strong", "", money(order.total))
        );

        if (nextStatus[order.status]) {

            const button = create(
                "button",
                "lo-button",
                buttonLabels[order.status]
            );

            button.type = "button";

            button.addEventListener("click", () => {

                updateOrder(
                    order.id,
                    nextStatus[order.status],
                    button
                );
            });

            card.appendChild(button);
        }

        return card;
    }

    function renderOrders(orders) {

        const columns = {
            NEW: get("loNewOrders"),
            PREPARING: get("loPreparingOrders"),
            READY: get("loReadyOrders")
        };

        Object.values(columns).forEach(column =>
            column.replaceChildren()
        );

        orders.forEach(order => {

            const column = columns[order.status];

            if (column) {

                column.appendChild(
                    createOrderCard(order)
                );
            }
        });

        Object.values(columns).forEach(column => {

            if (!column.children.length) {

                column.appendChild(
                    create(
                        "p",
                        "lo-empty",
                        "No orders"
                    )
                );
            }
        });

        renderHistory(orders);
    }

    function renderHistory(orders) {

        const tbody = get("loOrderHistory");

        tbody.replaceChildren();

        orders.slice(0, 15).forEach(order => {

            const row = create("tr");

            const quantity = order.items.reduce(
                (sum, item) => sum + item.quantity,
                0
            );

            row.append(

                create("td", "", `#${order.id}`),

                create("td", "", order.tableNumber),

                create("td", "", quantity),

                create("td", "", money(order.total)),

                create(
                    "td",
                    "lo-status-" +
                        order.status.toLowerCase(),
                    order.status
                )
            );

            tbody.appendChild(row);
        });

        if (!orders.length) {

            const row = create("tr");

            const cell = create(
                "td", "lo-empty", "No orders yet."
            );

            cell.colSpan = 5;

            row.appendChild(cell);

            tbody.appendChild(row);
        }
    }

    async function loadData() {

        const [orders, statistics] =
            await Promise.all([

                request("/owner/orders"),

                request("/owner/orders/statistics")
            ]);

        if (!Array.isArray(orders) ||
            statistics?.success !== true) {

            throw new Error("Invalid response");
        }

        renderStatistics(statistics);

        renderOrders(orders);

        setConnection(
            "● Live connection — Last updated: " +
                new Date().toLocaleTimeString(),
            "online"
        );
    }

    function clearData() {

        renderOrders([]);

        [
            "loRevenue",
            "loTotalOrders",
            "loMenuItems",
            "loActiveOrders",
            "loNewCount",
            "loPreparingCount",
            "loReadyCount",
            "loServedCount"

        ].forEach(id => {

            get(id).textContent = "—";
        });

        if (revenueChart) {

            revenueChart.destroy();

            revenueChart = null;
        }
    }

    function handleError(error) {

        if (error.status === 401 ||
            error.status === 403) {

            clearData();

            setConnection(
                "Session unavailable. Please login again.",
                "offline"
            );

            return;
        }

        setConnection(
            "Connection unavailable. Displayed data may be outdated.",
            "offline"
        );
    }

    async function refresh() {

        if (busy) return;

        busy = true;

        get("loRefresh").disabled = true;

        try {

            await loadData();

        } catch (error) {

            handleError(error);

        } finally {

            busy = false;

            get("loRefresh").disabled = false;
        }
    }

    async function updateOrder(id, status, button) {

        if (busy) return;

        busy = true;

        button.disabled = true;

        let updated = false;

        try {

            const csrf = await request("/auth/csrf");

            if (!csrf?.token || !csrf?.headerName) {

                throw new Error(
                    "Security token unavailable"
                );
            }

            await request(
                `/owner/orders/${id}/status`,
                {
                    method: "PATCH",

                    headers: {
                        "Content-Type": "application/json",
                        [csrf.headerName]: csrf.token
                    },

                    body: JSON.stringify({ status })
                }
            );

            updated = true;

            await loadData();

        } catch (error) {

            handleError(error);

            if (updated) {

                setConnection(
                    "Order updated. Refreshing data shortly.",
                    "offline"
                );

            } else if (error.status === 409) {

                setConnection(
                    "Order status changed. Refreshing...",
                    "offline"
                );

            } else if (error.status !== 401 &&
                       error.status !== 403) {

                setConnection(
                    "Update not confirmed. Refresh before retrying.",
                    "offline"
                );
            }

        } finally {

            busy = false;

            button.disabled = false;
        }
    }

    get("loRefresh").addEventListener(
        "click", refresh
    );

    document.addEventListener(
        "visibilitychange", () => {

            if (!document.hidden) refresh();
        }
    );

    window.addEventListener("online", refresh);

    setInterval(() => {

        if (!document.hidden) refresh();

    }, 5000);

    if (typeof lucide !== "undefined") {

        lucide.createIcons();
    }

    refresh();

})();

/* =====================================
   PART 22 - SECURE LOGOUT
===================================== */

(function () {

    "use strict";

    const API = window.DINESMART_CONFIG.API_BASE_URL;

    const oldButton = document.querySelector(
        "#logoutButton, #logoutBtn, #ownerLogout, " +
        "#ownerLogoutBtn, #dashboardLogout, " +
        "[data-action='logout'], .logout-btn"
    );

    if (!oldButton) {

        console.warn("Logout button not found");

        return;
    }

    const button = oldButton.cloneNode(true);

    oldButton.replaceWith(button);

    button.removeAttribute("onclick");

    button.addEventListener("click", async event => {

        event.preventDefault();

        if (!confirm("Are you sure you want to logout?")) {
            return;
        }

        button.disabled = true;

        try {

            const csrfResponse = await fetch(
                API + "/auth/csrf",
                {
                    credentials: "include",
                    cache: "no-store"
                }
            );

            if (!csrfResponse.ok) {
                throw new Error("Security token unavailable");
            }

            const csrf = await csrfResponse.json();

            if (!csrf.token || !csrf.headerName) {
                throw new Error("Invalid security token");
            }

            const response = await fetch(
                API + "/auth/logout",
                {
                    method: "POST",

                    credentials: "include",

                    headers: {
                        [csrf.headerName]: csrf.token
                    }
                }
            );

            if (!response.ok) {

                throw new Error("Logout failed");
            }

            window.location.replace("login.html");

        } catch (error) {

            console.error("Logout error:", error);

            alert(
                "Logout could not be confirmed. " +
                "Please try again."
            );

        } finally {

            button.disabled = false;
        }

    });

})();
