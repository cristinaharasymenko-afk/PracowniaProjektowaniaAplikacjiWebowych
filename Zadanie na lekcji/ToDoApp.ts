
class Plan {
    Title: string;
    DueDate: string;

    constructor(Title: string, DueDate: string) {
        this.Title = Title;
        this.DueDate = DueDate;
    }
}

const TitleTextBox = document.getElementById("TitleTextBox") as HTMLInputElement;
const DueDateDatePicker = document.getElementById("DueDateDatePicker") as HTMLInputElement;
const DostosujButton = document.getElementById("DostosujButton") as HTMLButtonElement;
const TasksListView = document.getElementById("TasksListView") as HTMLDivElement;
const komunikat = document.getElementById("komunikat") as HTMLParagraphElement;

let Tasks: Plan[] = [];

function wyswietlPlany(): void {
    TasksListView.replaceChildren();

    Tasks.forEach(plan => {
        const element = document.createElement("div");
        element.className = "plan";

        const nazwa = document.createElement("strong");
        nazwa.textContent = plan.Title;

        const data = document.createElement("span");
        data.textContent = " Zaplanowana data " + plan.DueDate.split("-").reverse().join(".");

        element.appendChild(nazwa);
        element.appendChild(data);

        TasksListView.appendChild(element);
    });
}

DostosujButton.addEventListener("click", function () {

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
