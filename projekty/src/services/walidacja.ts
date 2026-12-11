/**
 * Plik: src/services/walidacja.ts
 * Opis: sprawdzanie poprawności danych leku.
 * Etap: 3
 */
export function walidujLek(
    nazwa: string,
    ilosc: string,
    data: string
): string | null {

    if (nazwa.trim() === "") {
        return "Podaj nazwę leku.";
    }

    const liczba = Number(ilosc);
    if (
        ilosc.trim() === "" ||
        !Number.isInteger(liczba) ||
        liczba < 1 ||
        liczba > 999
    ) {
        return "Ilość musi być liczbą od 1 do 999.";
    }

    if (data === "") {
        return "Wybierz datę ważności.";
    }
    const wybranaData = new Date(data + "T00:00:00");
    if (isNaN(wybranaData.getTime())) {
        return "Nieprawidłowa data.";
    }
    return null;
}