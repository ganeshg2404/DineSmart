/* ==========================================
   DINESMART NAVBAR SCROLL ANIMATION
========================================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.style.padding = "10px 0";

    } else {

        header.style.padding = "18px 0";

    }

});
/* Activate Lucide Icons */

if (typeof lucide !== "undefined") {
    lucide.createIcons();
}

/* ==========================================
   PART 8 - INTERACTIVE DASHBOARD
========================================== */

const dashboardData = {

    today: {

        revenue: 12450,
        orders: 86,
        customers: 64,

        labels: [
            "10 AM",
            "11 AM",
            "12 PM",
            "1 PM",
            "2 PM",
            "3 PM",
            "4 PM"
        ],

        values: [
            850, 1200, 1800, 2500,
            2800, 2100, 1200
        ]

    },

    week: {

        revenue: 82450,
        orders: 548,
        customers: 412,

        labels: [
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"
        ],

        values: [
            7500, 9800, 8500, 12400,
            11250, 18000, 15000
        ]

    },

    month: {

        revenue: 348250,
        orders: 2184,
        customers: 1652,

        labels: [
            "Days 1-5",
            "Days 6-10",
            "Days 11-15",
            "Days 16-20",
            "Days 21-25",
            "Days 26-30"
        ],

        values: [
            35000, 48000, 52500,
            62750, 70000, 80000
        ]

    }

};

/* Indian Currency Formatter */

const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
});

/* Dashboard Elements */

const dashboardPeriod =
    document.getElementById("dashboardPeriod");

const revenueCanvas =
    document.getElementById("revenueChart");

let revenueChart = null;

/* ==========================================
   CREATE REVENUE CHART
========================================== */

if (revenueCanvas && typeof Chart !== "undefined") {

    const ctx = revenueCanvas.getContext("2d");

    const goldGradient = ctx.createLinearGradient(
        0, 0, 0, 280
    );

    goldGradient.addColorStop(
        0, "rgba(245,185,66,0.45)"
    );

    goldGradient.addColorStop(
        1, "rgba(245,185,66,0.02)"
    );

    revenueChart = new Chart(ctx, {

        type: "line",

        data: {

            labels: dashboardData.week.labels,

            datasets: [{

                label: "Revenue",

                data: dashboardData.week.values,

                borderColor: "#F5B942",

                backgroundColor: goldGradient,

                borderWidth: 3,

                tension: 0.4,

                fill: true,

                pointRadius: 4,

                pointHoverRadius: 7,

                pointBackgroundColor: "#F5B942",

                pointBorderColor: "#111827"

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            interaction: {
                intersect: false,
                mode: "index"
            },

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {

                    backgroundColor: "#0B111D",

                    titleColor: "#FFFFFF",

                    bodyColor: "#F5B942",

                    borderColor: "#273244",

                    borderWidth: 1,

                    padding: 12,

                    callbacks: {

                        label: function(context) {

                            return "Revenue: " +
                                currencyFormatter.format(
                                    context.parsed.y
                                );

                        }

                    }

                }

            },

            scales: {

                x: {

                    ticks: {
                        color: "#9CA3AF"
                    },

                    grid: {
                        display: false
                    }

                },

                y: {

                    beginAtZero: true,

                    ticks: {

                        color: "#9CA3AF",

                        callback: function(value) {

                            return "₹" +
                                (value / 1000) + "k";

                        }

                    },

                    grid: {
                        color: "rgba(255,255,255,0.06)"
                    }

                }

            }

        }

    });

}

/* ==========================================
   UPDATE DASHBOARD
========================================== */

function updateDashboard(period) {

    const data = dashboardData[period];

    if (!data) return;

    document.getElementById("totalRevenue")
        .textContent =
        currencyFormatter.format(data.revenue);

    document.getElementById("totalOrders")
        .textContent =
        data.orders.toLocaleString("en-IN");

    document.getElementById("totalCustomers")
        .textContent =
        data.customers.toLocaleString("en-IN");

    document.getElementById("averageOrder")
        .textContent =
        currencyFormatter.format(
            data.revenue / data.orders
        );

    if (revenueChart) {

        revenueChart.data.labels = data.labels;

        revenueChart.data.datasets[0].data =
            data.values;

        revenueChart.update();

    }

}

/* Date Filter Event */

if (dashboardPeriod) {

    dashboardPeriod.addEventListener(
        "change",
        function () {

            updateDashboard(this.value);

        }
    );

    updateDashboard(dashboardPeriod.value);

}

/* ==========================================
   PART 9 - KITCHEN DISPLAY SYSTEM
========================================== */



/* ==========================================
   PART 10 - AI ORDERING ASSISTANT
========================================== */

const aiSection = document.getElementById("ai");

if (aiSection) {

    /* ======================================
       RESTAURANT MENU DATABASE (DEMO)
    ====================================== */

    const aiMenu = [

        {
            id: 1,
            name: "Margherita Pizza",
            price: 299,
            category: "pizza",
            veg: true,
            emoji: "🍕"
        },

        {
            id: 2,
            name: "White Sauce Pasta",
            price: 279,
            category: "pasta",
            veg: true,
            emoji: "🍝"
        },

        {
            id: 3,
            name: "Classic Chicken Burger",
            price: 249,
            category: "burger",
            veg: false,
            emoji: "🍔"
        },

        {
            id: 4,
            name: "French Fries",
            price: 129,
            category: "fries",
            veg: true,
            emoji: "🍟"
        },

        {
            id: 5,
            name: "Cold Coffee",
            price: 149,
            category: "drinks",
            veg: true,
            emoji: "🥤"
        },

        {
            id: 6,
            name: "Paneer Pizza",
            price: 349,
            category: "pizza",
            veg: true,
            emoji: "🍕"
        },

        {
            id: 7,
            name: "Chocolate Brownie",
            price: 179,
            category: "dessert",
            veg: true,
            emoji: "🍫"
        },

        {
            id: 8,
            name: "Chicken Pizza",
            price: 399,
            category: "pizza",
            veg: false,
            emoji: "🍕"
        },

        {
            id: 9,
            name: "Veg Burger",
            price: 199,
            category: "burger",
            veg: true,
            emoji: "🍔"
        }

    ];

    /* ======================================
       CHATBOT ELEMENTS
    ====================================== */

    const aiMessages =
        document.getElementById("aiMessages");

    const aiChatForm =
        document.getElementById("aiChatForm");

    const aiChatInput =
        document.getElementById("aiChatInput");

    const aiCartPanel =
        document.getElementById("aiCartPanel");

    const aiCartItems =
        document.getElementById("aiCartItems");

    const aiCheckoutMessage =
        document.getElementById("aiCheckoutMessage");

    let aiCart = {};

    /* ======================================
       ADD CHAT MESSAGE
    ====================================== */

    function addAIMessage(text, sender, foods = []) {

        const message = document.createElement("div");

        message.className =
            `ai-message ${sender}-message`;

        const bubble = document.createElement("div");

        bubble.className = "ai-message-bubble";

        const paragraph = document.createElement("p");

        paragraph.textContent = text;

        bubble.appendChild(paragraph);

        /* Generate Food Cards */

        foods.forEach(food => {

            const card = document.createElement("div");

            card.className = "ai-food-card";

            card.innerHTML = `

                <div class="ai-food-image">
                    ${food.emoji}
                </div>

                <div class="ai-food-details">

                    <h4>${food.name}</h4>

                    <p>
                        ${food.veg
                            ? "Vegetarian"
                            : "Non-Vegetarian"}
                    </p>

                    <strong>₹${food.price}</strong>

                </div>

                <button
                    type="button"
                    class="ai-add-food"
                    data-ai-food="${food.id}"
                    aria-label="Add ${food.name} to cart">

                    +

                </button>

            `;

            bubble.appendChild(card);

        });

        message.appendChild(bubble);

        aiMessages.appendChild(message);

        aiMessages.scrollTop =
            aiMessages.scrollHeight;

    }

    /* ======================================
       SMART RECOMMENDATION ENGINE
    ====================================== */

    function getAIResponse(message) {

        const text = message.toLowerCase();

        let results = [...aiMenu];

        let recognized = false;

        /* Greeting */

        if (/^(hi|hello|hey|namaste)[!. ]*$/.test(text)) {

            return {

                reply:
                    "Hello! Welcome to DineSmart. " +
                    "Try asking for pizza, vegetarian food " +
                    "or dishes under ₹300.",

                foods: []

            };

        }

        /* Thank You */

        if (/^(thanks|thank you|thankyou)[!. ]*$/.test(text)) {

            return {

                reply:
                    "You're welcome! Enjoy your meal.",

                foods: []

            };

        }

        /* Allergy Questions */

        if (/allerg|gluten|celiac|dairy.free|nut.free/.test(text)) {

            return {

                reply:
                    "Please confirm ingredients and allergy " +
                    "information with restaurant staff. " +
                    "This demo cannot verify food allergens.",

                foods: []

            };

        }

        /* Vegetarian / Non-Vegetarian Filter */

        if (/non[\s-]?veg|chicken/.test(text)) {

            results = results.filter(food => !food.veg);

            recognized = true;

        } else if (/\bveg\b|vegetarian|paneer/.test(text)) {

            results = results.filter(food => food.veg);

            recognized = true;

        }

        /* Budget Filter */

        const budgetMatch = text.match(
            /(?:under|below|less than|budget(?: of)?|within|upto|up to)\s*(?:₹|rs\.?)?\s*(\d+)/
        );

        const currencyMatch = text.match(
            /(?:₹|rs\.?)\s*(\d+)/
        );

        const budget = budgetMatch || currencyMatch;

        if (budget) {

            const maxPrice = Number(budget[1]);

            results = results.filter(food => {

                return food.price <= maxPrice;

            });

            recognized = true;

        }

        /* Food Category Filter */

        const categories = [

            {
                words: /pizza/,
                category: "pizza"
            },

            {
                words: /burger/,
                category: "burger"
            },

            {
                words: /pasta/,
                category: "pasta"
            },

            {
                words: /fries/,
                category: "fries"
            },

            {
                words: /coffee|drink|beverage/,
                category: "drinks"
            },

            {
                words: /dessert|sweet|brownie/,
                category: "dessert"
            }

        ];

        const matchedCategories = categories.filter(item => {

            return item.words.test(text);

        });

        if (matchedCategories.length > 0) {

            results = results.filter(food => {

                return matchedCategories.some(item => {

                    return food.category === item.category;

                });

            });

            recognized = true;

        }

        /* Specific Dish Filter */

        if (text.includes("paneer")) {

            results = results.filter(food => {

                return food.name.toLowerCase().includes("paneer");

            });

        }

        /* Cheapest Food */

        if (/cheap|cheapest|affordable/.test(text)) {

            results.sort((a, b) => a.price - b.price);

            results = results.slice(0, 3);

            recognized = true;

        }

        /* General Menu Requests */

        if (/menu|food|suggest|recommend|popular|hungry/.test(text)) {

            recognized = true;

        }

        /* Unsupported Questions */

        if (!recognized) {

            return {

                reply:
                    "I can help you explore our demo menu. " +
                    "Try 'Veg pizza', 'Food under ₹200' " +
                    "or 'Show desserts'.",

                foods: []

            };

        }

        /* No Matching Food */

        if (results.length === 0) {

            return {

                reply:
                    "Sorry! No dishes match your preferences. " +
                    "Try another food category or budget.",

                foods: []

            };

        }

        /* Return Recommendations */

        return {

            reply:
                "Here are some delicious options " +
                "from our menu. Tap + to add a dish " +
                "to your cart!",

            foods: results

        };

    }

    /* ======================================
       SEND MESSAGE
    ====================================== */

    function sendAIMessage(message) {

        const cleanMessage = message.trim();

        if (!cleanMessage) return;

        toggleAICart(false);

        addAIMessage(cleanMessage, "user");

        aiChatInput.value = "";

        const response = getAIResponse(cleanMessage);

        addAIMessage(

            response.reply,

            "bot",

            response.foods

        );

    }

    /* Chat Form Submission */

    aiChatForm.addEventListener("submit", event => {

        event.preventDefault();

        sendAIMessage(aiChatInput.value);

    });

    /* Quick Reply Buttons */

    aiSection.querySelectorAll("[data-ai-query]")
        .forEach(button => {

            button.addEventListener("click", () => {

                sendAIMessage(button.dataset.aiQuery);

            });

        });

    /* ======================================
       SHOPPING CART FUNCTIONS
    ====================================== */

    function updateAICart() {

        aiCartItems.innerHTML = "";

        let total = 0;
        let count = 0;

        aiMenu.forEach(food => {

            const quantity = aiCart[food.id] || 0;

            if (quantity === 0) return;

            total += food.price * quantity;

            count += quantity;

            const item = document.createElement("div");

            item.className = "ai-cart-item";

            item.innerHTML = `

                <div>

                    <h4>
                        ${food.emoji} ${food.name}
                    </h4>

                    <p>₹${food.price * quantity}</p>

                </div>

                <div class="ai-quantity-controls">

                    <button
                        type="button"
                        data-ai-minus="${food.id}"
                        aria-label="Remove one ${food.name}">

                        −

                    </button>

                    <span>${quantity}</span>

                    <button
                        type="button"
                        data-ai-plus="${food.id}"
                        aria-label="Add one ${food.name}">

                        +

                    </button>

                </div>

            `;

            aiCartItems.appendChild(item);

        });

        /* Empty Cart */

        if (count === 0) {

            aiCartItems.innerHTML = `
                <p style="color:#9CA3AF;">
                    Your cart is empty.
                </p>
            `;

        }

        /* Update Cart Count */

        document.getElementById("aiCartCount")
            .textContent = count;

        /* Update Total Price */

        document.getElementById("aiCartTotal")
            .textContent = "₹" + total.toLocaleString("en-IN");

        document.getElementById("aiDemoCheckout")
            .disabled = count === 0;

        aiCheckoutMessage.textContent = "";

    }

    /* Add Food To Cart */

    function addFoodToAICart(foodId) {

        const food = aiMenu.find(item => {

            return item.id === foodId;

        });

        if (!food) return;

        aiCart[foodId] = (aiCart[foodId] || 0) + 1;

        updateAICart();

    }

    /* Remove Food From Cart */

    function removeFoodFromAICart(foodId) {

        if (!aiCart[foodId]) return;

        aiCart[foodId]--;

        if (aiCart[foodId] <= 0) {

            delete aiCart[foodId];

        }

        updateAICart();

    }

    /* ======================================
       CART BUTTON EVENTS
    ====================================== */

    aiSection.addEventListener("click", event => {

        const addButton =
            event.target.closest("[data-ai-food]");

        const plusButton =
            event.target.closest("[data-ai-plus]");

        const minusButton =
            event.target.closest("[data-ai-minus]");

        if (addButton) {

            addFoodToAICart(
                Number(addButton.dataset.aiFood)
            );

            addButton.textContent = "✓";

            setTimeout(() => {

                addButton.textContent = "+";

            }, 700);

        }

        if (plusButton) {

            addFoodToAICart(
                Number(plusButton.dataset.aiPlus)
            );

        }

        if (minusButton) {

            removeFoodFromAICart(
                Number(minusButton.dataset.aiMinus)
            );

        }

    });

    /* ======================================
       OPEN / CLOSE CART
    ====================================== */

    function toggleAICart(open) {

        aiCartPanel.hidden = !open;

        aiMessages.hidden = open;

        if (open) {

            updateAICart();

        }

    }

    document.getElementById("aiCartToggle")
        .addEventListener("click", () => {

            toggleAICart(aiCartPanel.hidden);

        });

    document.getElementById("aiCloseCart")
        .addEventListener("click", () => {

            toggleAICart(false);

        });

    /* ======================================
       DEMO CHECKOUT
    ====================================== */

    document.getElementById("aiDemoCheckout")
        .addEventListener("click", () => {

            const count = Object.values(aiCart)
                .reduce((sum, quantity) => {

                    return sum + quantity;

                }, 0);

            if (count === 0) return;

            aiCheckoutMessage.textContent =
                "Your demo order contains " +
                count +
                " item(s). No real order or payment " +
                "has been submitted.";

        });

    /* Initial Cart Render */

    updateAICart();

}

/* ==========================================
   PART 11 - PRICING SYSTEM
========================================== */

const pricingSection =
    document.getElementById("pricing");

if (pricingSection) {

    /* ======================================
       PRICING ELEMENTS
    ====================================== */

    const pricingToggleButtons =
        pricingSection.querySelectorAll(
            ".pricing-toggle-btn"
        );

    const pricingCards =
        pricingSection.querySelectorAll(
            ".pricing-card"
        );

    const pricingModal =
        document.getElementById("pricingModal");

    const selectedPlanName =
        document.getElementById("selectedPlanName");

    const selectedPlanPrice =
        document.getElementById("selectedPlanPrice");

    const selectedPlanBilling =
        document.getElementById("selectedPlanBilling");

    let currentBilling = "monthly";

    let selectedPricingPlan = null;

    /* Format Indian Currency */

    function formatPricingAmount(amount) {

        return amount.toLocaleString("en-IN", {

            minimumFractionDigits: 0,
            maximumFractionDigits: 2

        });

    }

    /* ======================================
       UPDATE PRICING
    ====================================== */

    function updatePricing(billing) {

        currentBilling = billing;

        pricingCards.forEach(card => {

            const priceElement =
                card.querySelector(".pricing-price");

            const billingElement =
                card.querySelector(".pricing-billing");

            const monthlyPrice =
                Number(priceElement.dataset.monthly);

            if (billing === "yearly") {

                /* Apply 20% Discount */

                const discountedPrice =
                    Math.round(monthlyPrice * 80) / 100;

                const yearlyTotal =
                    discountedPrice * 12;

                priceElement.textContent =
                    formatPricingAmount(discountedPrice);

                billingElement.textContent =
                    "₹" +
                    formatPricingAmount(yearlyTotal) +
                    " billed yearly";

            } else {

                priceElement.textContent =
                    formatPricingAmount(monthlyPrice);

                billingElement.textContent =
                    "Billed monthly";

            }

        });

        /* Update Active Toggle Button */

        pricingToggleButtons.forEach(button => {

            const isActive =
                button.dataset.billing === billing;

            button.classList.toggle(
                "active",
                isActive
            );

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

    }

    /* ======================================
       MONTHLY / YEARLY BUTTON EVENTS
    ====================================== */

    pricingToggleButtons.forEach(button => {

        button.addEventListener("click", () => {

            updatePricing(button.dataset.billing);

        });

    });

    /* ======================================
       PLAN SELECTION
    ====================================== */

    const planButtons =
        pricingSection.querySelectorAll("[data-plan]");

    planButtons.forEach(button => {

        button.addEventListener("click", () => {

            const card =
                button.closest(".pricing-card");

            const monthlyPrice = Number(

                card.querySelector(".pricing-price")
                    .dataset.monthly

            );

            const finalPrice =
                currentBilling === "yearly"
                    ? Math.round(monthlyPrice * 80) / 100
                    : monthlyPrice;

            selectedPricingPlan = {

                name: button.dataset.plan,

                billing: currentBilling,

                monthlyPrice: finalPrice,

                totalAmount:
                    currentBilling === "yearly"
                        ? finalPrice * 12
                        : finalPrice

            };

            /* Update Popup Content */

            selectedPlanName.textContent =
                selectedPricingPlan.name + " Plan";

            selectedPlanPrice.textContent =
                "₹" +
                formatPricingAmount(finalPrice) +
                " / month";

            if (currentBilling === "yearly") {

                selectedPlanBilling.textContent =
                    "₹" +
                    formatPricingAmount(finalPrice * 12) +
                    " billed yearly · Save 20%";

            } else {

                selectedPlanBilling.textContent =
                    "Monthly Subscription";

            }

            /* Open Popup */

            pricingModal.showModal();

        });

    });

    /* ======================================
       CLOSE POPUP
    ====================================== */

    document.getElementById("closePricingModal")
        .addEventListener("click", () => {

            pricingModal.close();

        });

    /* Close When Clicking Outside */

    pricingModal.addEventListener("click", event => {

        if (event.target === pricingModal) {

            pricingModal.close();

        }

    });

    /* ======================================
       CONFIRM DEMO PLAN
    ====================================== */

    document.getElementById("confirmPricingPlan")
        .addEventListener("click", () => {

            if (!selectedPricingPlan) return;

            try {

                localStorage.setItem(

                    "dinesmartSelectedPlan",

                    JSON.stringify(selectedPricingPlan)

                );

            } catch (error) {

                console.warn(
                    "Unable to save demo plan:",
                    error
                );

            }

            pricingModal.close();

            alert(

                selectedPricingPlan.name +
                " plan selected successfully! " +
                "This is a demo selection. " +
                "No subscription or payment has been made."

            );

        });

    /* Initial Pricing */

    updatePricing("monthly");

    /* Refresh Icons */

    if (typeof lucide !== "undefined") {

        lucide.createIcons();

    }

}

/* ==========================================
   PART 12 - FAQ ACCORDION SYSTEM
========================================== */

function initDineSmartFAQ() {

    const faqSection =
        document.getElementById("faq");

    if (!faqSection) return;

    const faqItems =
        faqSection.querySelectorAll(".faq-item");

    /* ======================================
       OPEN / CLOSE FAQ ITEM
    ====================================== */

    function setFaqState(item, isOpen) {

        const question =
            item.querySelector(".faq-question");

        const answer =
            item.querySelector(".faq-answer");

        const icon =
            item.querySelector(".faq-icon");

        item.classList.toggle("active", isOpen);

        question.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        answer.inert = !isOpen;

        /* Change Plus / Minus Icon */

        icon.innerHTML = isOpen
            ? '<i data-lucide="minus"></i>'
            : '<i data-lucide="plus"></i>';

    }

    /* ======================================
       FAQ CLICK EVENTS
    ====================================== */

    faqItems.forEach(item => {

        const question =
            item.querySelector(".faq-question");

        question.addEventListener("click", () => {

            const isAlreadyOpen =
                item.classList.contains("active");

            /* Close All Questions */

            faqItems.forEach(otherItem => {

                setFaqState(otherItem, false);

            });

            /* Open Selected Question */

            if (!isAlreadyOpen) {

                setFaqState(item, true);

            }

            /* Refresh Lucide Icons */

            if (typeof lucide !== "undefined") {

                lucide.createIcons();

            }

        });

    });

    /* ======================================
       INITIAL FAQ STATE
    ====================================== */

    faqItems.forEach((item, index) => {

        setFaqState(item, index === 0);

    });

    if (typeof lucide !== "undefined") {

        lucide.createIcons();

    }

}

/* Initialize FAQ After HTML Loads */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initDineSmartFAQ
    );

} else {

    initDineSmartFAQ();
}

/* ==========================================
   PART 13 - CONTACT AND FOOTER SYSTEM
========================================== */

function initDineSmartContactFooter() {

    /* ======================================
       CONTACT FORM
    ====================================== */

    


    /* ======================================
       AUTOMATIC FOOTER YEAR
    ====================================== */

    const footerYear =
        document.getElementById("dsFooterYear");

    if (footerYear) {

        footerYear.textContent =
            new Date().getFullYear();

    }


    /* ======================================
       BACK TO TOP BUTTON
    ====================================== */

    const backToTop =
        document.getElementById("dsBackToTop");

    if (backToTop) {

        function updateBackToTop() {

            if (window.scrollY > 500) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        }

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );

        backToTop.addEventListener("click", () => {

            const reducedMotion =
                window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

            window.scrollTo({

                top: 0,

                behavior: reducedMotion
                    ? "instant"
                    : "smooth"

            });

        });

        updateBackToTop();

    }


    /* ======================================
       REFRESH LUCIDE ICONS
    ====================================== */

    if (typeof lucide !== "undefined") {

        lucide.createIcons();

    }

}


/* Initialize After HTML Loads */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initDineSmartContactFooter
    );

} else {

    initDineSmartContactFooter();

}

/* ==========================================
   PART 15 - BACKEND CONNECTION
========================================== */

const DS_API_BASE_URL =
    window.DINESMART_CONFIG.API_BASE_URL;

async function checkDineSmartBackend() {

    const statusDot =
        document.getElementById("backendStatusDot");

    const statusText =
        document.getElementById("backendStatusText");

    if (!statusDot || !statusText) return;

    try {

        const response = await fetch(
            `${DS_API_BASE_URL}/health`,
            {
                signal: AbortSignal.timeout(5000),
                cache: "no-store"
            }
        );

        if (!response.ok) {

            throw new Error("Server unavailable");

        }

        const data = await response.json();

        if (data.status !== "ONLINE") {

            throw new Error("Backend not ready");

        }

        statusDot.classList.remove("offline");
        statusDot.classList.add("online");

        statusText.textContent =
            "Backend Connected";

    } catch (error) {

        statusDot.classList.remove("online");
        statusDot.classList.add("offline");

        statusText.textContent =
            "Backend Offline";

    }

}

function initBackendConnection() {

    checkDineSmartBackend();

    setInterval(
        checkDineSmartBackend,
        30000
    );

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initBackendConnection
    );

} else {

    initBackendConnection();

}


/* ==========================================
   PART 15.2 - LIVE MENU API CONNECTION
========================================== */

function initDineSmartLiveMenu() {

    const menuGrid =
        document.getElementById("liveMenuGrid");

    const menuStatus =
        document.getElementById("liveMenuStatus");

    const searchInput =
        document.getElementById("liveMenuSearch");

    const categorySelect =
        document.getElementById("liveMenuCategory");

    const typeSelect =
        document.getElementById("liveMenuType");

    const budgetSelect =
        document.getElementById("liveMenuBudget");

    if (
        !menuGrid ||
        !menuStatus ||
        !searchInput ||
        !categorySelect ||
        !typeSelect ||
        !budgetSelect
    ) return;


    const MENU_API =
        window.DINESMART_CONFIG.API_BASE_URL + "/menu";

    let searchTimer;

    let requestId = 0;


    /* FOOD CATEGORY ICONS */

    const foodIcons = {

        "Pizza": "🍕",

        "Starters": "🍢",

        "Main Course": "🍛",

        "Burger": "🍔",

        "Beverages": "☕",

        "Desserts": "🍰"

    };


    /* SAFE TEXT ELEMENT */

    function createElement(tag, className, text) {

        const element =
            document.createElement(tag);

        if (className) {

            element.className = className;

        }

        if (text !== undefined) {

            element.textContent = text;

        }

        return element;

    }


    /* LOAD CATEGORIES */

    async function loadCategories() {

        try {

            const response = await fetch(
                `${MENU_API}/categories`,
                {
                    signal: AbortSignal.timeout(5000)
                }
            );

            if (!response.ok) {

                throw new Error("Category request failed");

            }

            const categories =
                await response.json();

            categorySelect.replaceChildren(
                new Option("All Categories", "")
            );

            categories.forEach(category => {

                categorySelect.add(
                    new Option(category, category)
                );

            });

        } catch (error) {

            console.error(
                "Unable to load categories:",
                error
            );

        }

    }


    /* DISPLAY MENU ITEMS */

    function renderMenu(items) {

        menuGrid.replaceChildren();

        if (items.length === 0) {

            menuGrid.appendChild(

                createElement(
                    "p",
                    "live-menu-empty",
                    "No food items found."
                )

            );

            return;

        }

        items.forEach(item => {

            const card = createElement(
                "article",
                "live-food-card"
            );

            const icon = createElement(
                "div",
                "live-food-icon",
                foodIcons[item.category] || "🍽️"
            );

            icon.setAttribute(
                "aria-hidden",
                "true"
            );

            const meta = createElement(
                "div",
                "live-food-meta"
            );

            const type = createElement(

                "span",

                item.vegetarian
                    ? "live-food-type"
                    : "live-food-type nonveg",

                item.vegetarian
                    ? "● Vegetarian"
                    : "● Non-Veg"

            );

            const category = createElement(
                "span",
                "live-food-category",
                item.category
            );

            meta.append(type, category);

            const name = createElement(
                "h3",
                "",
                item.name
            );

            const description = createElement(
                "p",
                "",
                item.description
            );

            const bottom = createElement(
                "div",
                "live-food-bottom"
            );

            const price = createElement(

                "span",

                "live-food-price",

                Number(item.price).toLocaleString(
                    "en-IN",
                    {
                        style: "currency",
                        currency: "INR",
                        maximumFractionDigits: 2
                    }
                )

            );

            const availability = createElement(

                "span",

                item.available
                    ? "live-food-availability"
                    : "live-food-availability unavailable",

                item.available
                    ? "Available"
                    : "Unavailable"

            );

            bottom.append(price, availability);

            card.append(
                icon,
                meta,
                name,
                description,
                bottom
            );

            menuGrid.appendChild(card);

        });

    }


    /* FETCH MENU FROM JAVA BACKEND */

    async function loadMenu() {

        const currentRequest = ++requestId;

        const params = new URLSearchParams();

        if (searchInput.value.trim()) {

            params.set(
                "search",
                searchInput.value.trim()
            );

        }

        if (categorySelect.value) {

            params.set(
                "category",
                categorySelect.value
            );

        }

        if (typeSelect.value !== "") {

            params.set(
                "vegetarian",
                typeSelect.value
            );

        }

        if (budgetSelect.value) {

            params.set(
                "maxPrice",
                budgetSelect.value
            );

        }

        menuStatus.className =
            "live-menu-status";

        menuStatus.textContent =
            "Loading menu from backend...";

        try {

            const response = await fetch(

                `${MENU_API}?${params.toString()}`,

                {
                    signal: AbortSignal.timeout(5000),
                    cache: "no-store"
                }

            );

            if (!response.ok) {

                throw new Error("Menu API failed");

            }

            const items = await response.json();

            if (currentRequest !== requestId) return;

            renderMenu(items);

            menuStatus.className =
                "live-menu-status online";

            menuStatus.textContent =
                `● Live Backend Menu — ${items.length} items`;

        } catch (error) {

            if (currentRequest !== requestId) return;

            menuStatus.className =
                "live-menu-status offline";

            menuStatus.textContent =
                "● Menu Server Offline or Unavailable";

            menuGrid.replaceChildren(

                createElement(

                    "p",

                    "live-menu-empty",

                    "Unable to load menu. Please start " +
                    "the Spring Boot backend and refresh."

                )

            );

        }

    }


    /* SEARCH EVENTS */

    searchInput.addEventListener("input", () => {

        clearTimeout(searchTimer);

        searchTimer = setTimeout(
            loadMenu,
            300
        );

    });

    categorySelect.addEventListener(
        "change",
        loadMenu
    );

    typeSelect.addEventListener(
        "change",
        loadMenu
    );

    budgetSelect.addEventListener(
        "change",
        loadMenu
    );


    /* INITIAL LOAD */

    loadCategories();

    loadMenu();

    if (typeof lucide !== "undefined") {

        lucide.createIcons();

    }

}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initDineSmartLiveMenu
    );

} else {

    initDineSmartLiveMenu();

}
/* ==========================================
   PART 15.3 - LIVE KITCHEN API
========================================== */


/* ==========================================
   PART 15.3 - LIVE KITCHEN API
========================================== */

function initLiveKitchen() {

    const section =
        document.getElementById("kitchen");

    const connection =
        document.getElementById("lkConnection");

    const demoButton =
        document.getElementById("lkDemoOrder");

    const refreshButton =
        document.getElementById("lkRefresh");

    if (
        !section ||
        !connection ||
        !demoButton ||
        !refreshButton
    ) return;


    const API =
        window.DINESMART_CONFIG.API_BASE_URL;

    let busy = false;


    const columns = {

        NEW:
            document.getElementById("lkNewOrders"),

        PREPARING:
            document.getElementById("lkPreparingOrders"),

        READY:
            document.getElementById("lkReadyOrders")

    };


    const counters = {

        NEW:
            document.getElementById("lkNewCount"),

        PREPARING:
            document.getElementById("lkPreparingCount"),

        READY:
            document.getElementById("lkReadyCount"),

        SERVED:
            document.getElementById("lkServedCount")

    };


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


    // SAFE HTML ELEMENT CREATION

    function make(tag, className, text) {

        const element =
            document.createElement(tag);

        if (className) {

            element.className = className;

        }

        if (text !== undefined) {

            element.textContent = text;

        }

        return element;

    }


    // FORMAT PRICE

    function money(value) {

        return Number(value).toLocaleString(

            "en-IN",

            {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 2
            }

        );

    }


    // API REQUEST

    async function request(path, options = {}) {

        const response = await fetch(

            `${API}${path}`,

            {
                ...options,
                cache: "no-store",
                signal: AbortSignal.timeout(5000)
            }

        );

        if (!response.ok) {

            throw new Error(
                `Request failed: ${response.status}`
            );

        }

        return response.json();

    }


    // CREATE ORDER CARD

    function createOrderCard(order) {

        const card =
            make("article", "lk-order-card");


        const header =
            make("div", "lk-order-header");

        header.append(

            make(
                "strong",
                "",
                `Order #${order.id}`
            ),

            make(
                "span",
                "",
                `Table ${order.tableNumber}`
            )

        );


        const time = make(

            "p",

            "lk-order-time",

            new Date(order.createdAt)
                .toLocaleString("en-IN")

        );


        card.append(header, time);


        order.items.forEach(item => {

            const row =
                make("div", "lk-order-item");

            row.append(

                make(
                    "span",
                    "",
                    `${item.quantity} × ${item.name}`
                ),

                make(
                    "span",
                    "",
                    money(item.subtotal)
                )

            );

            card.appendChild(row);

        });


        const total = make(

            "div",

            "lk-order-total",

            money(order.total)

        );


        card.appendChild(total);


        if (nextStatus[order.status]) {

            const button = make(

                "button",

                order.status === "READY"
                    ? "lk-order-btn ready"
                    : "lk-order-btn",

                buttonLabels[order.status]

            );

            button.type = "button";

            button.addEventListener(
                "click",
                () => updateOrder(order, button)
            );

            card.appendChild(button);

        }

        return card;

    }


    // RENDER ALL ORDERS

    function renderOrders(orders) {

        Object.keys(counters).forEach(status => {

            counters[status].textContent =
                orders.filter(
                    order => order.status === status
                ).length;

        });


        Object.keys(columns).forEach(status => {

            const column = columns[status];

            column.replaceChildren();


            const filteredOrders = orders.filter(

                order => order.status === status

            );


            if (filteredOrders.length === 0) {

                column.appendChild(

                    make(
                        "p",
                        "lk-empty",
                        "No orders"
                    )

                );

                return;

            }


            filteredOrders.forEach(order => {

                column.appendChild(
                    createOrderCard(order)
                );

            });

        });

    }


    // FETCH ORDERS

    async function loadOrders() {

        const orders = await request("/orders");

        renderOrders(orders);

        connection.className = "online";

        connection.textContent =
            "● Kitchen Backend Connected";

    }


    function showError(error) {

        connection.className = "offline";

        connection.textContent =
            "● Kitchen request failed. Refresh to retry.";

        console.error(error);

    }


    // REFRESH KITCHEN

    async function refreshOrders() {

        if (busy) return;

        busy = true;

        try {

            await loadOrders();

        } catch (error) {

            showError(error);

        } finally {

            busy = false;

        }

    }


    // UPDATE ORDER STATUS

    async function updateOrder(order, button) {

        if (busy) return;

        busy = true;

        button.disabled = true;

        try {

            await request(

                `/orders/${order.id}/status`,

                {
                    method: "PATCH",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        status:
                            nextStatus[order.status]

                    })
                }

            );

            await loadOrders();

        } catch (error) {

            showError(error);

        } finally {

            busy = false;

            button.disabled = false;

        }

    }


    // ADD DEMO CUSTOMER ORDER

    async function addDemoOrder() {

        if (busy) return;

        busy = true;

        demoButton.disabled = true;

        try {

            const menu = await request("/menu");

            const availableItems = menu.filter(

                item => item.available

            );


            if (availableItems.length === 0) {

                throw new Error(
                    "No available menu items"
                );

            }


            const selectedItem = availableItems[

                Math.floor(
                    Math.random() *
                    availableItems.length
                )

            ];


            await request("/orders", {

                method: "POST",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body: JSON.stringify({

                    tableNumber:
                        Math.floor(Math.random() * 10) + 1,

                    items: [

                        {
                            menuItemId: selectedItem.id,

                            quantity: 1
                        }

                    ]

                })

            });


            await loadOrders();

        } catch (error) {

            showError(error);

        } finally {

            busy = false;

            demoButton.disabled = false;

        }

    }


    // BUTTON EVENTS

    demoButton.addEventListener(

        "click",

        addDemoOrder

    );


    refreshButton.addEventListener(

        "click",

        refreshOrders

    );


    // AUTOMATIC REFRESH

    refreshOrders();

    setInterval(refreshOrders, 5000);


    if (typeof lucide !== "undefined") {

        lucide.createIcons();

    }

}


if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initLiveKitchen

    );

} else {

    initLiveKitchen();

}

/* ==========================================
   PART 15.4 - CONTACT BACKEND API
========================================== */

function initDineSmartContactAPI() {

    const form =
        document.getElementById("dsContactForm");

    const status =
        document.getElementById("dsFormStatus");

    if (!form || !status) return;


    const submitButton =
        form.querySelector('button[type="submit"]');

    if (!submitButton) return;


    const CONTACT_API =
        window.DINESMART_CONFIG.API_BASE_URL + "/contact";


    let submitting = false;


    // SHOW FORM STATUS

    function showStatus(type, message) {

        status.classList.remove(
            "loading",
            "success",
            "error"
        );

        status.classList.add(type);

        status.textContent = message;

    }


    // READ FORM FIELD

    function getValue(id) {

        return document
            .getElementById(id)
            .value.trim();

    }


    // SUBMIT CONTACT FORM

    form.addEventListener("submit", async event => {

        event.preventDefault();

        if (submitting) return;

        if (!form.reportValidity()) return;


        const enquiry = {

            fullName:
                getValue("dsFullName"),

            restaurantName:
                getValue("dsRestaurantName"),

            email:
                getValue("dsEmail"),

            phone:
                getValue("dsPhone"),

            subject:
                getValue("dsSubject"),

            message:
                getValue("dsMessage")

        };


        if (
            !enquiry.fullName ||
            !enquiry.restaurantName ||
            !enquiry.email ||
            !enquiry.subject ||
            !enquiry.message
        ) {

            showStatus(
                "error",
                "Please complete all required fields."
            );

            return;

        }


        submitting = true;

        submitButton.disabled = true;


        showStatus(
            "loading",
            "Submitting your enquiry..."
        );


        try {

            const response = await fetch(

                CONTACT_API,

                {
                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify(enquiry),

                    signal: AbortSignal.timeout(10000)
                }

            );


            if (response.status === 400) {

                showStatus(
                    "error",
                    "Please check your form details."
                );

                return;

            }


            if (!response.ok) {

                throw new Error(
                    "Request failed"
                );

            }


            const result =
                await response.json();


            if (!result.success) {

                throw new Error(
                    "Submission failed"
                );

            }


            form.reset();


            showStatus(

                "success",

                "Enquiry submitted successfully! " +
                "Reference ID: " +
                result.enquiryId

            );


        } catch (error) {

            showStatus(

                "error",

                "Submission could not be confirmed. " +
                "Check the backend before trying again."

            );


        } finally {

            submitting = false;

            submitButton.disabled = false;

        }

    });

}

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initDineSmartContactAPI

    );

} else {

    initDineSmartContactAPI();

}
