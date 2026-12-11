/**
 * Plik: src/services/magazyn.ts
 * Opis: zapisywanie i odczytywanie danych apteczki.
 * Etap: 5
 */
import { Apteczka } from "./apteczka.js";
import { Lek } from "../models/Lek.js";

const KLUCZ = "apteczka.v1";
export function zapisz(apteczka: Apteczka): void {
    try {
        const dane = JSON.stringify(apteczka);
        localStorage.setItem(KLUCZ, dane);
    }
    catch {
        console.log("Nie udało się zapisać danych.");
    }
}
export function wczytaj(): Apteczka {
    const apteczka = new Apteczka();

    try {
        const dane = localStorage.getItem(KLUCZ);

        if (dane === null) {
            return apteczka;
        }
        const obiekt = JSON.parse(dane);

        if (!Array.isArray(obiekt.leki)) {
            return apteczka;
        }
        apteczka.leki = obiekt.leki.map((lek: Lek) =>
            new Lek(
                lek.id,
                lek.nazwa,
                lek.ilosc,
                lek.dataWaznosci
            )
        );
        apteczka.nastepneId = Math.max(
            obiekt.nastepneId || 1,
            ...apteczka.leki.map(lek => lek.id + 1),
            1
        );

        return apteczka;
    }
    catch {
        localStorage.removeItem(KLUCZ);
        const komunikat = document.getElementById("komunikat");

        if (komunikat !== null) {
            komunikat.textContent = "Nie udało się odczytać danych. Utworzono pustą apteczkę.";
            komunikat.className = "alert alert-warning";
        }
        return apteczka;
    }
}