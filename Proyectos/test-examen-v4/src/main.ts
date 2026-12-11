// test-examen-v4 · Mi biblioteca
// Empieza por src/types/book.ts (paso 1) y sigue la hoja del enunciado.
import { createBookForm, createBookItem, createList, createSearchInput, createTitle, getElement } from "./components/dom";
import { DEFAULT_COVER, initialBooks } from "./services/books";
import { loadBooks, saveBooks } from "./services/storage";
import "./style.css";
import type { AppState } from "./types/book";

const app = getElement("#app", HTMLDivElement);

//titulo




//Search
const searchInput = createSearchInput();
const form = createBookForm();

const formError = document.createElement("p");
formError.setAttribute("role", "status");
formError.tabIndex = -1;
form.append(formError);


const counter = document.createElement("p");
const storageMessage = document.createElement("p");
storageMessage.setAttribute("role", "status");
//Añadir libros
//Datos sonre libros y favoritos
//ul con los <li> de los libros

const list = createList();

//Necesitamos el paso 4, el estado (state)

let state: AppState = {
  books: loadBooks() ?? initialBooks,
  search: ""
};

app.append(createTitle("Mi Biblioteca", "h1"), searchInput, form, counter, storageMessage, list);
//paso 5, creamos la funcion de renderizado
function render(): void {
  //calcular lo que se ve
  const text = state.search.trim().toLowerCase();
  //aqui ponemos cosas para filtrar ...
  const visible = state.books.filter(
    b => b.title.toLowerCase().includes(text) || b.author.toLowerCase().includes(text));

  const items = visible.map(book => createBookItem(book, toogleFavorite, deleteBook));


  // siempre hay que reemplazar todo el ul (replaceChildren)

  list.replaceChildren(...items);

  const favorites = state.books.filter(book => book.favorite).length;
  counter.textContent = `Mostrando ${visible.length} de ${state.books.length} · Favoritos: ${favorites}`;

}
//declaracion de funciones

function toogleFavorite(id: number): void {
  state = {
    ...state,
    books: state.books.map(b => b.id === id ? { ...b, favorite: !b.favorite } : b)
  };
  persistentBooks();
  render();
}

function deleteBook(id: number): void {
  state = {
    ...state,
    books: state.books.filter(b => b.id !== id)
  };
  persistentBooks();
  render();
};

function setItem(key: string, value: AppState): void {
  localStorage.setItem(key, JSON.stringify(value));
};


function persistentBooks(): void {
  storageMessage.textContent = saveBooks(state.books) ? "" : "No se han podido guardar en el localStorage";
}

//---------------------------Eventos--------------------------

searchInput.addEventListener("input", () => {
  state = { ...state, search: searchInput.value };
  console.log(state);
  render();
});

form.addEventListener("submit", (event) => {

  event.preventDefault(); // <-- Voy a parar la accion del submit por defecto

  // Cogemos la data del formulario
  const data = new FormData(form);
  const title = String(data.get("title") ?? "").trim();
  const author = String(data.get("author") ?? "").trim();
  const year = Number(data.get("year"));

  // Validar
  if (title === "") {
    formError.textContent = "Escribe el título del libro.";
    formError.focus();
    return;
  }
  if (author === "") {
    formError.textContent = "Escribe el autor del libro.";
    formError.focus();
    return;
  }
  if (!Number.isInteger(year) || year <= 0) {
    formError.textContent = "Escribe un año entero mayor que cero.";
    formError.focus();
    return;
  }

  // Borrar mensaje de error si todo es correcto
  formError.textContent = "";

  // Calcular el id nuevo. El mayor que exista + 1 (así nunca se repite)
  const newId = Math.max(0, ...state.books.map(b => b.id)) + 1;

  // 7. Crear el estado nuevo
  state = {
    ...state,
    books: [...state.books, {
      id: newId,
      title,
      author,
      year,
      cover: DEFAULT_COVER,
      favorite: false
    }],
  };

  // 8. Vacia el formulario y llamar a render
  form.reset();
  render();
});


// ---------------------- inicio de la aplicacion ---------------------------------
//
// HAY QUE HACER UNA FUNCION PARA ESTO 

setItem("books", state);
render();
