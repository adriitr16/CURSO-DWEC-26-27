import { students } from "./services/students";
import { average, isPassed } from "./utils/grades";

// const averageText = document.getElementById("average");
const averageText = document.querySelector("#average"); //<------ Busca
const listU = document.querySelector("#student-list")

if (!(averageText instanceof HTMLParagraphElement)) {
  throw new Error("Falta el párrafo con ide average"); //<--------- Comprueba
}

if (!(listU instanceof HTMLUListElement)) {
  throw new Error("Falta la etiqueta <ul>");
}

averageText.textContent = `Media: ${average(students).toFixed(2)}` //<-------- Modifica

for (const student of students) {
  const item = document.createElement("li");
  item.textContent = `Estudiante: ${student.name} --- Nota: ${student.grade}`
  item.style.color = isPassed(student) ? 'green' : 'red'
  listU.appendChild(item);
}

const btnSearch = document.createElement("button");
btnSearch.textContent;
btnSearch.textContent = "Buscar"
averageText.appendChild(btnSearch)

const inputSearch = document.createElement("input");
inputSearch.type = "text"
inputSearch.placeholder = "Escriba nombre para buscar"
inputSearch.style.backgroundColor = "gray"
averageText.appendChild(inputSearch)

//
