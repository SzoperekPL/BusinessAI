
// ELEMENTY STRONY
const chat = document.getElementById("chat");
const input = document.getElementById("question");
const form = document.getElementById("chatForm");
const faqSearch = document.getElementById("faqSearch");

// HISTORIA ROZMÓW
let history = JSON.parse(localStorage.getItem("businessAIHistory") || "[]");

// DODAWANIE WIADOMOŚCI
function addMessage(text, type) {
    const message = document.createElement("div");

    message.className = "message " + type;
    message.textContent = text;

    chat.appendChild(message);
    chat.scrollTop = chat.scrollHeight;
}

// ZAPISYWANIE HISTORII
function saveHistory(question, answer) {
    history.push({
        question: question,
        answer: answer,
        date: new Date().toLocaleString("pl-PL")
    });

    localStorage.setItem(
        "businessAIHistory",
        JSON.stringify(history)
    );
}

// ANIMACJA PISANIA
function showTyping() {
    const typing = document.createElement("div");

    typing.className = "message bot typing";
    typing.innerHTML = "<span></span><span></span><span></span>";

    chat.appendChild(typing);
    chat.scrollTop = chat.scrollHeight;

    return typing;
}

// WYSYŁANIE PYTAŃ
async function answer(question) {
    if (!question.trim()) return;

    addMessage(question, "user");
    input.value = "";

    const typing = showTyping();

    try {
        const response = await fetch("/api/question", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: question
            })
        });

        if (!response.ok) {
            throw new Error("Błąd serwera");
        }

        const data = await response.json();

        // Pokazujemy animację przez minimum chwilę
        await new Promise(resolve => setTimeout(resolve, 700));

        typing.remove();

        addMessage(data.answer, "bot");

        saveHistory(question, data.answer);

    } catch (error) {
        typing.remove();

        addMessage(
            "Nie udało się połączyć z serwerem. Spróbuj ponownie.",
            "bot"
        );

        console.error(error);
    }
}

// OBSŁUGA FORMULARZA
form.addEventListener("submit", function(event) {
    event.preventDefault();
    answer(input.value);
});

// SZYBKIE PYTANIA I PRZYCISKI FAQ
document.querySelectorAll("[data-question]").forEach(button => {
    button.addEventListener("click", function() {
        answer(this.dataset.question);
    });
});

// WYSZUKIWARKA FAQ
faqSearch.addEventListener("input", function() {
    const search = this.value.toLowerCase();

    document.querySelectorAll("#popularQuestions button")
        .forEach(button => {
            button.style.display = button.textContent
                .toLowerCase()
                .includes(search) ? "block" : "none";
        });
});

// ZMIANA ZAWARTOŚCI CZATU
function showPage(page) {
    chat.innerHTML = "";

    if (page === "chat") {
        addMessage(
            "Witaj ponownie! Jestem Business AI. W czym mogę Ci pomóc?",
            "bot"
        );
    }

    else if (page === "faq") {
        addMessage(
            "Najczęściej zadawane pytania znajdziesz po prawej stronie. Możesz również skorzystać z wyszukiwarki FAQ.",
            "bot"
        );
    }

    else if (page === "history") {
        addMessage("Historia rozmów:", "bot");

        if (history.length === 0) {
            addMessage("Nie masz jeszcze zapisanych rozmów.", "bot");
        } else {
            history.forEach(item => {
                addMessage("Ty: " + item.question, "user");
                addMessage("Business AI: " + item.answer, "bot");
            });
        }
    }

    else if (page === "help") {
        addMessage(
            "Pomoc Business AI\n\nWpisz pytanie w polu na dole i kliknij Wyślij. Możesz też wybrać jedno z gotowych pytań.",
            "bot"
        );
    }

    else if (page === "settings") {
        addMessage(
            "Ustawienia\n\nTo miejsce na przyszłe ustawienia aplikacji. Będziemy je rozbudowywać.",
            "bot"
        );
    }
}

// MENU BOCZNE
document.querySelectorAll(".nav-button").forEach(button => {
    button.addEventListener("click", function() {
        document.querySelectorAll(".nav-button").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
        showPage(this.dataset.page);
    });
});

// SZYBKIE AKCJE
document.querySelectorAll(".action-grid button").forEach(button => {
    button.addEventListener("click", function() {
        const page = this.dataset.page;

        document.querySelectorAll(".nav-button").forEach(item => {
            item.classList.toggle(
                "active",
                item.dataset.page === page
            );
        });

        showPage(page);
    });
});

// PRZYCISK BUSINESS AI PRO
document.getElementById("proButton").addEventListener("click", function() {
    alert("Funkcje Business AI Pro przygotujemy w przyszłości!");
});
