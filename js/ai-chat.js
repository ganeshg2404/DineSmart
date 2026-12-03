
/* =====================================
   PART 21 - REAL AI CHATBOT
===================================== */

(function () {

    "use strict";

    const API = window.DINESMART_CONFIG.API_BASE_URL;

    const params = new URLSearchParams(
        window.location.search
    );

    const restaurantId = Number(
        params.get("restaurant")
    );

    const isCustomerPage =
        window.location.pathname.endsWith(
            "customer.html"
        );

    if (isCustomerPage &&
        (!Number.isSafeInteger(restaurantId) ||
         restaurantId <= 0)) {

        return;
    }

    const endpoint = isCustomerPage

        ? `/ai/chat/${restaurantId}`

        : "/ai/demo";

    let busy = false;

    const widget = document.createElement("div");

    widget.className = "ds-ai-widget";

    widget.innerHTML = `
        <button type="button"
                class="ds-ai-launcher"
                id="dsAiLauncher"
                aria-expanded="false"
                aria-controls="dsAiPanel">

            ✨ Ask DineSmart AI

        </button>

        <section class="ds-ai-panel"
                 id="dsAiPanel"
                 aria-label="DineSmart AI Assistant"
                 hidden>

            <header class="ds-ai-header">

                <div>
                    <h3>✨ DineSmart AI</h3>
                    <p>Smart Restaurant Assistant</p>
                </div>

                <button type="button"
                        class="ds-ai-close"
                        id="dsAiClose"
                        aria-label="Close chatbot">

                    ×

                </button>

            </header>

            <div class="ds-ai-messages"
                 id="dsAiMessages"
                 role="log"
                 aria-live="polite">
            </div>

            <div class="ds-ai-quick">

                <button type="button"
                    data-question="Suggest vegetarian food">

                    Vegetarian

                </button>

                <button type="button"
                    data-question="Suggest dishes under ₹300">

                    Under ₹300

                </button>

                <button type="button"
                    data-question="What dishes do you recommend?">

                    Recommendations

                </button>

            </div>

            <form class="ds-ai-form" id="dsAiForm">

                <input type="text"
                       id="dsAiInput"
                       maxlength="500"
                       autocomplete="off"
                       aria-label="Your question"
                       placeholder="Ask about the menu..."
                       required>

                <button type="submit" id="dsAiSend">
                    Send
                </button>

            </form>

            <p class="ds-ai-note">
                AI can make mistakes.
                Confirm prices and ingredients with staff.
                Do not enter personal information.
            </p>

        </section>
    `;

    document.body.appendChild(widget);

    const get = id => document.getElementById(id);

    const panel = get("dsAiPanel");

    const launcher = get("dsAiLauncher");

    const messages = get("dsAiMessages");

    const input = get("dsAiInput");

    const send = get("dsAiSend");

    function addMessage(text, type) {

        const message = document.createElement("div");

        message.className =
            "ds-ai-message ds-ai-" + type;

        message.textContent = text;

        messages.appendChild(message);

        messages.scrollTop = messages.scrollHeight;

        return message;
    }

    addMessage(
        "Hello! I'm your DineSmart AI assistant. " +
        "Ask me about available dishes, prices " +
        "or food recommendations.",
        "bot"
    );

    function openChat() {

        panel.hidden = false;

        launcher.setAttribute(
            "aria-expanded", "true"
        );

        input.focus();
    }

    function closeChat() {

        panel.hidden = true;

        launcher.setAttribute(
            "aria-expanded", "false"
        );

        launcher.focus();
    }

    launcher.addEventListener("click", () => {

        if (panel.hidden) {

            openChat();

        } else {

            closeChat();
        }
    });

    get("dsAiClose").addEventListener(
        "click", closeChat
    );

    panel.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeChat();
        }
    });

    async function request(path, options = {}) {

        const controller = new AbortController();

        const timeout = setTimeout(
            () => controller.abort(), 50000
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

    function setBusy(value) {

        busy = value;

        send.disabled = value;

        input.disabled = value;

        widget.querySelectorAll(
            "[data-question]"
        ).forEach(button => {

            button.disabled = value;
        });

        send.textContent =
            value ? "Wait..." : "Send";
    }

    async function sendMessage(question) {

        question = String(question).trim();

        if (busy || !question ||
            question.length > 500) return;

        addMessage(question, "user");

        input.value = "";

        setBusy(true);

        const loading = addMessage(
            "Thinking...",
            "bot"
        );

        try {

            const csrf = await request("/auth/csrf");

            if (!csrf?.token || !csrf?.headerName) {

                throw new Error(
                    "Security token unavailable"
                );
            }

            const result = await request(endpoint, {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    [csrf.headerName]: csrf.token
                },

                body: JSON.stringify({
                    message: question
                })
            });

            if (result.success !== true ||
                typeof result.reply !== "string") {

                throw new Error("Invalid AI response");
            }

            loading.textContent = result.reply;

        } catch (error) {

            if (error.status === 429) {

                loading.textContent =
                    "AI usage limit reached. " +
                    "Please try again later.";

            } else if (error.status === 503) {

                loading.textContent =
                    "AI service is currently unavailable. " +
                    "You can still browse the restaurant menu.";

            } else {

                loading.textContent =
                    "Unable to connect to AI. " +
                    "Please try again later.";
            }

        } finally {

            setBusy(false);

            messages.scrollTop =
                messages.scrollHeight;

            if (!panel.hidden) input.focus();
        }
    }

    get("dsAiForm").addEventListener(
        "submit", event => {

            event.preventDefault();

            sendMessage(input.value);
        }
    );

    widget.querySelectorAll(
        "[data-question]"
    ).forEach(button => {

        button.addEventListener("click", () => {

            sendMessage(button.dataset.question);
        });
    });

})();
