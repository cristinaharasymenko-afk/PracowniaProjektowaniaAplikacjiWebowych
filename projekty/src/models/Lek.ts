/**
 * Plik: src/models/Lek.ts
 * Opis: model leku.
 * Etap: 2 i 3
 */
export class Lek {
    id: number;
    nazwa: string;
    ilosc: number;
    dataWaznosci: string;

    constructor(id: number, nazwa: string, ilosc: number, dataWaznosci: string) {
        this.id = id;
        this.nazwa = nazwa;
        this.ilosc = ilosc;
        this.dataWaznosci = dataWaznosci;
    }

    status(dzis: Date): string {
        const data = new Date(this.dataWaznosci);
        const dzisiaj = new Date(dzis.toISOString().slice(0, 10));

        const dni = Math.floor(
            (data.getTime() - dzisiaj.getTime()) / 86400000
        );

        if (dni < 0) return "przeterminowany";
        if (dni <= 30) return "konczy-sie";

        return "ok";
    }

    render(): HTMLElement {
        const element = document.createElement("div");
        element.className = "lek";
        element.dataset.id = String(this.id);

        const nazwa = document.createElement("h5");
        nazwa.textContent = this.nazwa;

        const informacje = document.createElement("p");
        informacje.textContent =
            "Ilość: " + this.ilosc +
            " | Data ważności: " + this.dataWaznosci;

        const badge = document.createElement("span");
        badge.className = "status badge";

        const stan = this.status(new Date());

        if (stan === "przeterminowany") {
            badge.classList.add("bg-danger");
            badge.textContent = "Przeterminowany";
        } else if (stan === "konczy-sie") {
            badge.classList.add("bg-warning");
            badge.textContent = "Kończy się";
        } else {
            badge.classList.add("bg-success");
            badge.textContent = "Ważny";
        }

        const usun = document.createElement("button");
        usun.className = "btn btn-danger btn-sm usun-btn";
        usun.textContent = "Usuń";

        element.append(nazwa, informacje, badge, usun);
        return element;
    }
}