/**
 * Plik: src/services/slownik.ts
 * Opis: pobieranie nazw leków ze słownika.
 * Etap: 6
 */
export async function pobierzSlownik() {
const odpowiedz = await fetch("/public/data/slownik-lekow.json");
    if (!odpowiedz.ok) {
        throw new Error("Nie udało się pobrać słownika.");
    }
    const dane = await odpowiedz.json();
    return dane.map(element => Object.keys(element)[0]).filter(Boolean);
}
