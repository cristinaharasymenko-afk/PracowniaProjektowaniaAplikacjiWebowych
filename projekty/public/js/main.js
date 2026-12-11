import { walidujLek } from "./services/walidacja.js";
import { zapisz, wczytaj } from "./services/magazyn.js";
import { pobierzSlownik } from "./services/slownik.js";
const apteczka = wczytaj();
const nazwaInput = document.getElementById("nazwaInput");
const iloscInput = document.getElementById("iloscInput");
const dataInput = document.getElementById("dataInput");
const dodajButton = document.getElementById("dodajButton");
const listaLekow = document.getElementById("listaLekow");
const komunikat = document.getElementById("komunikat");
const filtrSelect = document.getElementById("filtrSelect");
const podsumowanie = document.getElementById("podsumowanie");
const eksportButton = document.getElementById("eksportButton");
function wyswietlLeki() {
    listaLekow.innerHTML = "";
    const leki = apteczka.getFiltered(filtrSelect.value, new Date());
    leki.forEach(lek => {
        const element = lek.render();
        const dawkaButton = document.createElement("button");
        dawkaButton.className = "btn btn-primary btn-sm dawka-btn";
        dawkaButton.textContent = "Weź dawkę";
        element.appendChild(dawkaButton);
        listaLekow.appendChild(element);
    });
    const przeterminowane = apteczka.leki.filter(lek => lek.status(new Date()) === "przeterminowany").length;
    podsumowanie.textContent =
        "Wszystkie leki: " + apteczka.leki.length +
            " | Przeterminowane: " + przeterminowane;
}
dodajButton.addEventListener("click", () => {
    const blad = walidujLek(nazwaInput.value, iloscInput.value, dataInput.value);
    if (blad !== null) {
        komunikat.textContent = blad;
        return;
    }
    apteczka.dodaj(nazwaInput.value.trim(), Number(iloscInput.value), dataInput.value);
    zapisz(apteczka);
    nazwaInput.value = "";
    iloscInput.value = "";
    dataInput.value = "";
    komunikat.textContent = "";
    wyswietlLeki();
});
listaLekow.addEventListener("click", event => {
    const cel = event.target;
    const element = cel.closest(".lek");
    if (!element)
        return;
    const id = Number(element.dataset.id);
    if (cel.classList.contains("usun-btn")) {
        apteczka.usun(id);
    }
    if (cel.classList.contains("dawka-btn")) {
        apteczka.przyjmijDawke(id);
    }
    zapisz(apteczka);
    wyswietlLeki();
});
filtrSelect.addEventListener("change", wyswietlLeki);
eksportButton.addEventListener("click", () => {
    const dane = JSON.stringify(apteczka.leki, null, 4);
    const plik = new Blob([dane], { type: "application/json" });
    const adres = URL.createObjectURL(plik);
    const link = document.createElement("a");
    link.href = adres;
    link.download = "apteczka-" + new Date().toISOString().slice(0, 10) + ".json";
    link.click();
    URL.revokeObjectURL(adres);
});
async function zaladujSlownik() {
    try {
        const nazwy = await pobierzSlownik();
        const slownik = document.getElementById("slownikLekow");
        nazwy.forEach(nazwa => {
            const opcja = document.createElement("option");
            opcja.value = nazwa;
            slownik.appendChild(opcja);
        });
    }
    catch {
        komunikat.textContent = "Nie udało się pobrać słownika.";
    }
}
wyswietlLeki();
zaladujSlownik();
