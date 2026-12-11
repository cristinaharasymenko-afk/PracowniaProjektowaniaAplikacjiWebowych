/**
 * Plik: src/services/Apteczka.ts
 * Opis: lista leków i operacje na niej.
 * Etap: 4
 */
import { Lek } from "../models/Lek.js";
export class Apteczka {

    leki: Lek[] = [];
    nastepneId: number = 1;

    constructor() {
    }

    dodaj(nazwa: string, ilosc: number, dataWaznosci: string): Lek {

        const lek = new Lek(
            this.nastepneId,
            nazwa,
            ilosc,
            dataWaznosci
        );
        this.leki.push(lek);
        this.nastepneId++;
        return lek;
    }
    usun(id: number): boolean {

        const indeks = this.leki.findIndex(lek => lek.id === id);
        if (indeks === -1) {
            return false;
        }

        this.leki.splice(indeks, 1);
        return true;
    }

    getById(id: number): Lek | undefined {

        return this.leki.find(lek => lek.id === id);
    }

    przyjmijDawke(id: number): boolean {
        const lek = this.getById(id);
        if (lek === undefined || lek.ilosc <= 0) {
            return false;
        }
        lek.ilosc--;

        return true;
    }
    getFiltered(
        filtr: string,
        dzis: Date
    ): Lek[] {
        if (filtr === "przeterminowane") {
            return this.leki.filter(
                lek => lek.status(dzis) === "przeterminowany"
            );
        }

        if (filtr === "konczace") {
            return this.leki.filter(
                lek => lek.status(dzis) === "konczy-sie"
            );
        }

        if (filtr === "wazne") {
            return this.leki.filter(
                lek => lek.status(dzis) !== "przeterminowany"
            );
        }
        return this.leki;
    }
}