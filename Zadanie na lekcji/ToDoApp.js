"use strict";
class Plan {
    constructor(Title, DueDate) {
        this.Title = Title;
        this.DueDate = DueDate;
    }
}
const TitleTextBox = document.getElementById("TitleTextBox");
const DueDateDatePicker = document.getElementById("DueDateDatePicker");
const DostosujButton = document.getElementById("DostosujButton");
const TasksListView = document.getElementById("TasksListView");
const komunikat = document.getElementById("komunikat");
let Tasks = [];
function wyswietlPlany() {
    TasksListView.replaceChildren();
    Tasks.forEach(plan => {
        const element = document.createElement("div");
        element.className = "plan";
        const nazwa = document.createElement("strong");
        nazwa.textContent = plan.Title;
        const separator = document.createElement("span");
        separator.textContent = " -> ";
        const data = document.createElement("span");
        data.textContent = plan.DueDate.split("-").reverse().join(".");
        element.appendChild(nazwa);
        element.appendChild(separator);
        element.appendChild(data);
        TasksListView.appendChild(element);
    });
}
DostosujButton.addEventListener("click", () => {
    const title = TitleTextBox.value.trim();
    const date = DueDateDatePicker.value;
    if (title === "" || date === "") {
        komunikat.textContent = "Wpisz plan i wybierz termin!";
        return;
    }
    const nowyPlan = new Plan(title, date);
    Tasks.push(nowyPlan);
    wyswietlPlany();
    TitleTextBox.value = "";
    DueDateDatePicker.value = "";
    komunikat.textContent = "";
});
