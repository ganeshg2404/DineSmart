
(function () {

    "use strict";

    const API = window.DINESMART_CONFIG.API_BASE_URL;

    const get = id => document.getElementById(id);

    const params = new URLSearchParams(
        window.location.search
    );

    const restaurantId = Number(
        params.get("restaurant")
    );

    const tableNumber = Number(
        params.get("table")
    );

    const cart = new Map();

    let menu = [];
    let restaurantOpen = false;
    let busy = false;
    let uncertainOrder = false;

    const money = value =>
        "₹" + Number(value).toFixed(2);

    function create(tag, className, text) {

        const element = document.createElement(tag);

        if (className) element.className = className;

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }

    function setStatus(message) {
        get("orderStatus").textContent = message;
    }

    async function request(path, options = {}) {

        const controller = new AbortController();

        const timeout = setTimeout(
            () => controller.abort(), 15000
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

    function foodIcon(category) {

        const name = category.toLowerCase();

        if (name.includes("pizza")) return "🍕";
        if (name.includes("burger")) return "🍔";
        if (name.includes("beverage")) return "☕";
        if (name.includes("dessert")) return "🍰";

        return "🍽️";
    }

    function renderMenu() {

        const search = get("menuSearch")
            .value.toLowerCase().trim();

        const container = get("customerMenu");

        container.replaceChildren();

        const filtered = menu.filter(item =>
            item.name.toLowerCase().includes(search) ||
            item.category.toLowerCase().includes(search)
        );

        if (!filtered.length) {

            container.appendChild(
                create("p", "", "No food items found.")
            );

            return;
        }

        filtered.forEach(item => {

            const card = create("article", "food-card");

            const button = create(
                "button", "", "+ Add to Cart"
            );

            button.disabled =
                !restaurantOpen || busy || uncertainOrder;

            button.addEventListener("click", () => {

                if (busy || !restaurantOpen ||
                    uncertainOrder) return;

                const existing = cart.get(item.id);

                if (!existing && cart.size >= 30) {

                    setStatus(
                        "Maximum 30 different food items."
                    );

                    return;
                }

                cart.set(item.id, {
                    item,
                    quantity: Math.min(
                        20,
                        (existing?.quantity || 0) + 1
                    )
                });

                renderCart();
            });

            card.append(
                create(
                    "div", "food-icon",
                    foodIcon(item.category)
                ),

                create("h3", "", item.name),

                create("p", "", item.description),

                create(
                    "p", "food-type",
                    item.vegetarian
                        ? "Vegetarian"
                        : "Non-Vegetarian"
                ),

                create(
                    "div", "food-price",
                    money(item.price)
                ),

                button
            );

            container.appendChild(card);
        });
    }

    function changeQuantity(id, change) {

        if (busy || uncertainOrder) return;

        const entry = cart.get(id);

        if (!entry) return;

        entry.quantity = Math.min(
            20, entry.quantity + change
        );

        if (entry.quantity <= 0) {
            cart.delete(id);
        }

        renderCart();
    }

    function renderCart() {

        const container = get("cartItems");

        container.replaceChildren();

        let totalPaise = 0;

        if (!cart.size) {

            container.appendChild(
                create("p", "", "Your cart is empty.")
            );
        }

        cart.forEach(({ item, quantity }) => {

            totalPaise +=
                Math.round(Number(item.price) * 100)
                * quantity;

            const row = create("div", "cart-row");

            const info = create("div");

            info.append(
                create("strong", "", item.name),
                create("p", "", money(item.price))
            );

            const controls = create(
                "div", "quantity-controls"
            );

            const minus = create("button", "", "−");
            const plus = create("button", "", "+");

            minus.disabled = busy || uncertainOrder;

            plus.disabled =
                busy || uncertainOrder || quantity >= 20;

            minus.addEventListener("click", () =>
                changeQuantity(item.id, -1)
            );

            plus.addEventListener("click", () =>
                changeQuantity(item.id, 1)
            );

            controls.append(
                minus,
                create("span", "", quantity),
                plus
            );

            row.append(info, controls);

            container.appendChild(row);
        });

        get("cartTotal").textContent =
            money(totalPaise / 100);

        get("placeOrder").disabled =
            !cart.size ||
            !restaurantOpen ||
            busy ||
            uncertainOrder;
    }

    async function loadMenu() {

        try {

            const data = await request(
                `/customer/restaurants/${restaurantId}/menu`
            );

            get("restaurantName").textContent =
                data.restaurantName;

            restaurantOpen = data.open === true;

            get("restaurantStatus").textContent =
                restaurantOpen
                    ? "● Open for orders"
                    : "● Restaurant is closed";

            menu = data.items;

            renderMenu();
            renderCart();

        } catch (error) {

            restaurantOpen = false;

            get("restaurantName").textContent =
                "Menu unavailable";

            setStatus(
                "Unable to load menu. Please check the QR link and backend."
            );

            renderCart();
        }
    }

    async function placeOrder() {

        if (busy || !restaurantOpen ||
            !cart.size || uncertainOrder) return;

        if (!window.confirm(
            `Place your order for Table ${tableNumber}?`
        )) return;

        busy = true;

        renderMenu();
        renderCart();

        setStatus("Placing your order...");

        let submitted = false;

        try {

            const csrf = await request("/auth/csrf");

            if (!csrf?.headerName || !csrf?.token) {
                throw new Error("Security token unavailable");
            }

            const payload = {

                tableNumber,

                items: Array.from(cart.values())
                    .map(entry => ({
                        menuItemId: entry.item.id,
                        quantity: entry.quantity
                    }))
            };

            submitted = true;

            const result = await request(
                `/customer/restaurants/${restaurantId}/orders`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        [csrf.headerName]: csrf.token
                    },

                    body: JSON.stringify(payload)
                }
            );

            if (!result.success) {
                throw new Error("Unconfirmed order");
            }

            cart.clear();

            setStatus(
                `Order #${result.orderId} placed successfully! ` +
                `Table ${result.tableNumber}. ` +
                `Total: ${money(result.total)}.`
            );

        } catch (error) {

            if (submitted &&
                (!error.status || error.status >= 500)) {

                uncertainOrder = true;

                setStatus(
                    "Order confirmation unavailable. " +
                    "Check with restaurant staff before ordering again."
                );

            } else if (error.status === 409) {

                setStatus(
                    "Restaurant is currently closed."
                );

            } else if (error.status === 400) {

                setStatus(
                    "Menu items may have changed. Refresh the menu."
                );

            } else {

                setStatus(
                    "Unable to place order. Please try again."
                );
            }

        } finally {

            busy = false;

            renderMenu();
            renderCart();
        }
    }

    if (!Number.isSafeInteger(restaurantId) ||
        restaurantId <= 0 ||
        !Number.isInteger(tableNumber) ||
        tableNumber < 1 ||
        tableNumber > 100) {

        get("restaurantName").textContent =
            "Invalid QR Code";

        setStatus(
            "Please scan a valid restaurant table QR code."
        );

        return;
    }

    get("tableBadge").textContent =
        `Table No. ${tableNumber}`;

    get("menuSearch").addEventListener(
        "input", renderMenu
    );

    get("placeOrder").addEventListener(
        "click", placeOrder
    );

    loadMenu();

})();
