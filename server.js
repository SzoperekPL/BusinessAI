const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Odczytywanie danych JSON
app.use(express.json());

// Wyświetlanie aplikacji z folderu public
app.use(express.static(path.join(__dirname, "public")));

// Sprawdzanie działania serwera

app.get("/api/health", (req, res) => {
    res.json({
        status: "działa",
        message: "Business AI jest uruchomione!"
    });
});
app.get("/api/health", (req, res) => {
    res.json({
        status: "działa",
        message: "Business AI jest uruchomione!"
    });
});
// Odbieranie pytań od użytkownika
app.post("/api/question", (req, res) => {
    const question = String(req.body.question || "").toLowerCase();

    let answer;

    if (question.includes("paczka") || question.includes("zamówienie")) {
        answer = "Chętnie pomożemy sprawdzić Twoje zamówienie! Przygotuj numer zamówienia.";
    }
    else if (question.includes("cena") || question.includes("koszt produktu")) {
        answer = "Aby sprawdzić cenę, podaj nazwę lub link do interesującego Cię produktu.";
    }
    else if (question.includes("zwrot")) {
        answer = "Chcesz zwrócić produkt? Sprawdź zasady zwrotów sklepu lub skontaktuj się z obsługą.";
    }
    else if (question.includes("reklamac")) {
        answer = "Przykro nam z powodu problemu! Opisz usterkę produktu i skontaktuj się z obsługą sklepu.";
    }
    else if (question.includes("buty") || question.includes("produkt") || question.includes("dostępność")) {
        answer = "Chętnie sprawdzimy dostępność! Podaj nazwę produktu.";
    }
    else if (question.includes("godzin") || question.includes("otwarte")) {
        answer = "Godziny otwarcia zależą od sklepu. Sprawdź zakładkę Kontakt na jego stronie.";
    }
    else if (question.includes("płatno") || question.includes("zapłacić")) {
        answer = "Dostępne metody płatności znajdziesz podczas składania zamówienia.";
    }
    else if (question.includes("dostaw")) {
        answer = "Informacje o kosztach i dostępnych metodach dostawy znajdziesz w koszyku.";
    }
    else if (question.includes("ile idzie") || question.includes("kiedy przyjdzie")) {
        answer = "Czas dostawy zależy od wybranej metody wysyłki. Sprawdź potwierdzenie zamówienia.";
    }
    else if (question.includes("anul") || question.includes("zrezygnować")) {
        answer = "Chcesz anulować zamówienie? Jak najszybciej skontaktuj się z obsługą sklepu.";
    }
    else if (question.includes("adres")) {
        answer = "Chcesz zmienić adres dostawy? Skontaktuj się z obsługą sklepu przed wysłaniem paczki.";
    }
    else if (question.includes("faktur")) {
        answer = "Potrzebujesz faktury? Sprawdź możliwość jej wystawienia podczas składania zamówienia.";
    }
    else if (question.includes("rabat") || question.includes("promoc")) {
        answer = "Aktualne promocje i rabaty znajdziesz w zakładce Promocje.";
    }
    else if (question.includes("kod")) {
        answer = "Kod rabatowy możesz wpisać w odpowiednim polu w koszyku.";
    }
    else if (question.includes("kontakt") || question.includes("telefon") || question.includes("email")) {
        answer = "Dane kontaktowe sklepu znajdziesz w zakładce Kontakt.";
    }
    else if (question.includes("bezpiecz") || question.includes("bezpieczeństwo")) {
        answer = "Korzystaj wyłącznie z oficjalnych metod płatności udostępnionych przez sklep.";
    }
    else if (question.includes("zgub") || question.includes("nie dotar")) {
        answer = "Jeśli paczka nie dotarła, sprawdź jej status i skontaktuj się z obsługą sklepu.";
    }
    else if (question.includes("uszkodz") || question.includes("zepsut")) {
        answer = "Przykro nam! Zrób zdjęcia uszkodzenia i skontaktuj się ze sklepem w sprawie reklamacji.";
    }
    else if (question.includes("rozmiar") || question.includes("wymiary")) {
        answer = "Informacje o rozmiarach znajdziesz w tabeli rozmiarów przy produkcie.";
    }
    else if (question.includes("cześć") || question.includes("witam") || question.includes("hej")) {
        answer = "Cześć! W czym mogę Ci dzisiaj pomóc?";
    }
    else if (question.includes("dziękuję") || question.includes("dzięki")) {
        answer = "Cała przyjemność po naszej stronie! Czy mogę pomóc jeszcze w czymś?";
    }
    else {
        answer = "Nie znam jeszcze odpowiedzi na to pytanie. Spróbuj opisać problem inaczej lub skontaktuj się z obsługą sklepu.";
    }

    res.json({ answer: answer });
}); 
    // Uruchamianie serwera
app.listen(PORT, () => {
    console.log(`Business AI działa na http://localhost:${PORT}`);
});
