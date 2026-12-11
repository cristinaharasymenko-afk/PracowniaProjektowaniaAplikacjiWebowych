/**
 * Plik: src/services/Apteczka.ts
 * Opis: lista leków i operacje na niej.
 * Etap: 4
 */
import { Lek } from "../models/Lek.js";
export class Apteczka {
    constructor() {
        this.leki = [];
        this.nastepneId = 1;
    }
    dodaj(nazwa, ilosc, dataWaznosci) {
        const lek = new Lek(this.nastepneId, nazwa, ilosc, dataWaznosci);
        this.leki.push(lek);
        this.nastepneId++;
        return lek;
    }
    usun(id) {
        const indeks = this.leki.findIndex(lek => lek.id === id);
        if (indeks === -1) {
            return false;
        }
        this.leki.splice(indeks, 1);
        return true;
    }
    getById(id) {
        return this.leki.find(lek => lek.id === id);
    }
    przyjmijDawke(id) {
        const lek = this.getById(id);
        if (lek === undefined || lek.ilosc <= 0) {
            return false;
        }
        lek.ilosc--;
        return true;
    }
    getFiltered(filtr, dzis) {
        if (filtr === "przeterminowane") {
            return this.leki.filter(lek => lek.status(dzis) === "przeterminowany");
        }
        if (filtr === "konczace") {
            return this.leki.filter(lek => lek.status(dzis) === "konczy-sie");
        }
        if (filtr === "wazne") {
            return this.leki.filter(lek => lek.status(dzis) !== "przeterminowany");
        }
        return this.leki;
    }
}
