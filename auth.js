document.addEventListener("DOMContentLoaded", () => {

    // =========================================================
    // CONFIG
    // =========================================================
    const API_BASE_URL = "https://content-creator-assistance.onrender.com";

    // =========================================================
    // ELEMENTS
    // =========================================================
    const loginModal = document.getElementById("login-modal");
    const signupModal = document.getElementById("signup-modal");
    const allModals = [loginModal, signupModal];

    const loginBtnSidebar = document.getElementById("login-btn-sidebar");
    const signupBtnSidebar = document.getElementById("signup-btn-sidebar");
    const closeBtns = document.querySelectorAll(".modal-close-btn");
    const switchLinks = document.querySelectorAll("[data-switch]");

    const loginForm = document.getElementById("login-form");
    const signupForm = document.getElementById("signup-form");

    const loginEmail = document.getElementById("login-email");
    const loginPassword = document.getElementById("login-password");
    const signupEmail = document.getElementById("signup-email");
    const signupPassword = document.getElementById("signup-password");

    const loginErrorMsg = document.getElementById("auth-error-msg-login");
    const signupErrorMsg = document.getElementById("auth-error-msg-signup");

    const guestUI = document.querySelectorAll(".guest-ui");
    const authUI = document.querySelectorAll(".auth-ui");
    const logoutBtn = document.getElementById("logout-btn-sidebar");

    const chatContainer = document.getElementById("chat-container");
    const historyListContainer = document.getElementById("history-list-container");
    const heroTitle = document.getElementById("hero-title");
    const sidebar = document.getElementById("sidebar");

    const promptInput = document.getElementById("prompt-input");
    const generateBtn = document.getElementById("generate-btn");

    chatContainer.style.display = "none";

    // =========================================================
    // MODAL HELPERS
    // =========================================================
    function openModal(id) {
        document.getElementById(id)?.classList.add("active");
    }

    function closeModal(id) {
        document.getElementById(id)?.classList.remove("active");
    }

    function closeAllModals() {
        allModals.forEach(m => m?.classList.remove("active"));
    }

    // =========================================================
    // MARKDOWN (FULL CHATGPT SUPPORT)
    // =========================================================
    function simpleMarkdownToHTML(text) {
        return marked.parse(text);
    }

    // =========================================================
    // CHAT: APPEND BASIC MESSAGE
    // =========================================================
    function appendMessage(text, type = "ai", isLoading = false) {
        const bubble = document.createElement("div");
        bubble.className = `chat-bubble chat-bubble-${type}`;

        if (isLoading) {
            bubble.innerHTML = "…";
            bubble.classList.add("loading");
        } else {
            bubble.innerHTML = simpleMarkdownToHTML(text);
        }

        chatContainer.appendChild(bubble);
        chatContainer.scrollTop = chatContainer.scrollHeight;
        return bubble;
    }

    // =========================================================
    // CHAT: CHATGPT-STYLE BUBBLE WITH ICON COPY BUTTON
    // =========================================================
    function appendMessageWithButtons(text, type = "ai") {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble chat-bubble-${type}`;

    // CONTENT FIRST (Markdown rendered)
    const content = document.createElement("div");
    content.className = "bubble-content";
    content.innerHTML = type === "ai"
        ? simpleMarkdownToHTML(text)
        : text;

    bubble.appendChild(content);

    // COPY BUTTON (hidden until hover)
    if (type === "ai") {
        const buttonsWrapper = document.createElement("div");
        buttonsWrapper.className = "bubble-buttons-wrapper";

        const copyBtn = document.createElement("button");
        copyBtn.className = "bubble-copy-btn";
        copyBtn.innerHTML = `
            <svg width="17" height="17" viewBox="0 0 24 24">
                <path fill="currentColor"
                d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 
                0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 
                2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
            </svg>
        `;

        // ✅ Copy the rendered output (no markup)
        copyBtn.onclick = () => {
            const plain = content.innerText;  
            navigator.clipboard.writeText(plain);
        };

        buttonsWrapper.appendChild(copyBtn);
        bubble.appendChild(buttonsWrapper);
    }

    chatContainer.appendChild(bubble);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}


    // =========================================================
    // TYPING EFFECT
    // =========================================================
    function typeTextEffect(el, fullText) {
        el.textContent = "";
        el.classList.remove("loading");

        let i = 0;

        function type() {
            if (i < fullText.length) {
                el.textContent += fullText[i++];
                chatContainer.scrollTop = chatContainer.scrollHeight;
                setTimeout(type, 18);
            } else {
                el.innerHTML = simpleMarkdownToHTML(fullText);
            }
        }

        type();
    }

    // =========================================================
    // UI UPDATE
    // =========================================================
    function updateUI() {
        const token = localStorage.getItem("access_token");

        if (token) {
            guestUI.forEach(el => el.style.display = "none");
            authUI.forEach(el => el.style.display = "block");
            loadHistoryList();
        } else {
            guestUI.forEach(el => el.style.display = "flex");
            authUI.forEach(el => el.style.display = "none");
            historyListContainer.innerHTML = "";
        }
    }

    // =========================================================
    // LOAD HISTORY LIST
    // =========================================================
    async function loadHistoryList() {
        const token = localStorage.getItem("access_token");
        if (!token) return;

        try {
            const res = await fetch(`${API_BASE_URL}/api/history`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (!res.ok) throw new Error("Failed");

            const items = await res.json();
            historyListContainer.innerHTML = "";

            if (items.length === 0) {
                historyListContainer.innerHTML =
                    `<p style="color:#888; font-style:italic;">No history yet.</p>`;
                return;
            }

            items.forEach(item => {
                const link = document.createElement("a");
                link.className = "history-item";
                link.dataset.id = item.id;
                link.textContent = item.title;
                historyListContainer.appendChild(link);
            });
        } catch {
            historyListContainer.innerHTML =
                `<p style="color:#f87171;">Error loading history.</p>`;
        }
    }

    // =========================================================
    // LOAD CHAT
    // =========================================================
    async function loadChat(id) {
        const token = localStorage.getItem("access_token");
        if (!token) return;

        chatContainer.innerHTML = "";
        appendMessage("Loading chat…", "ai");

        try {
            const res = await fetch(`${API_BASE_URL}/api/history/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (!res.ok) throw new Error("Chat not found");

            const chat = await res.json();

            chatContainer.innerHTML = "";
            appendMessageWithButtons(chat.prompt_content, "user");
            appendMessageWithButtons(chat.generated_result, "ai");

        } catch (err) {
            appendMessage(`Error: ${err.message}`);
        }
    }

    // =========================================================
    // HANDLE PROMPT SUBMISSION
    // =========================================================
    let currentChatId = null;

    async function handlePromptSubmit() {
        chatContainer.style.display = "flex";

        const prompt = promptInput.value.trim();
        if (!prompt) return;

        appendMessageWithButtons(prompt, "user");
        promptInput.value = "";
        generateBtn.disabled = true;

        const loadingBubble = appendMessage("…", "ai", true);

        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers.Authorization = `Bearer ${token}`;

        try {
            const res = await fetch(`${API_BASE_URL}/respond`, {
                method: "POST",
                headers,
                body: JSON.stringify({
                    prompt,
                    max_sentences: 2,
                    num_responses: 1,
                    chat_id: currentChatId
                })
            });

            if (!res.ok) throw new Error("Server error");

            const data = await res.json();

            if (data.meta?.chat_id) {
                currentChatId = data.meta.chat_id;
                history.pushState({}, "", `?chat_id=${currentChatId}`);
            }

            typeTextEffect(loadingBubble, data.result);

        } catch (err) {
            loadingBubble.textContent = `Error: ${err.message}`;
        } finally {
            generateBtn.disabled = false;
        }
    }

    // =========================================================
    // EVENT LISTENERS
    // =========================================================
    generateBtn?.addEventListener("click", handlePromptSubmit);

    promptInput?.addEventListener("keydown", e => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handlePromptSubmit();
        }
    });

    sidebar?.addEventListener("click", e => {
        const link = e.target.closest(".history-item");
        if (link) loadChat(link.dataset.id);
    });

    loginBtnSidebar?.addEventListener("click", () => {
        closeAllModals();
        openModal("login-modal");
    });

    signupBtnSidebar?.addEventListener("click", () => {
        closeAllModals();
        openModal("signup-modal");
    });

    closeBtns.forEach(btn =>
        btn.addEventListener("click", () => closeModal(btn.dataset.modal))
    );

    switchLinks.forEach(link =>
        link.addEventListener("click", () => {
            closeAllModals();
            openModal(link.dataset.switch);
        })
    );

    // REGISTER
    signupForm?.addEventListener("submit", async e => {
        e.preventDefault();

        signupErrorMsg.style.display = "none";

        try {
            const res = await fetch(`${API_BASE_URL}/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: signupEmail.value,
                    password: signupPassword.value
                })
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error);

            signupForm.reset();
            closeAllModals();
            openModal("login-modal");

            loginErrorMsg.textContent = "Account created!";
            loginErrorMsg.style.color = "#34d399";
            loginErrorMsg.style.display = "block";

        } catch (err) {
            signupErrorMsg.textContent = err.message;
            signupErrorMsg.style.display = "block";
        }
    });

    // LOGIN
    loginForm?.addEventListener("submit", async e => {
        e.preventDefault();
        loginErrorMsg.style.display = "none";

        try {
            const res = await fetch(`${API_BASE_URL}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: loginEmail.value,
                    password: loginPassword.value
                })
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error);

            localStorage.setItem("access_token", data.access_token);

            loginForm.reset();
            closeAllModals();
            updateUI();

            const chatFromURL = new URLSearchParams(location.search).get("chat_id");
            if (chatFromURL) loadChat(chatFromURL);

        } catch (err) {
            loginErrorMsg.textContent = err.message;
            loginErrorMsg.style.display = "block";
        }
    });

    // LOGOUT
    logoutBtn?.addEventListener("click", () => {
        localStorage.removeItem("access_token");
        updateUI();
        chatContainer.innerHTML = "";
        heroTitle.style.display = "block";
        history.pushState({}, "", "index.html");
    });

    // =========================================================
    // INIT
    // =========================================================
    updateUI();

    const chatId = new URLSearchParams(location.search).get("chat_id");
    if (chatId && localStorage.getItem("access_token")) {
        loadChat(chatId);
    }
});
