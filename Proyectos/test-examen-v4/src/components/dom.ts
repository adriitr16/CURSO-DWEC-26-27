// Vamos a contruir la piezas que aparecen por pantalla

import type { Book } from "../types/book";


export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error("No encuentro el selector esperado");
  }
  return element;
}

// Recibe un texto y un tipo y genera un <heading del tipo indicado>
export function createTitle(text: string, type: "h1" | "h2" | "h3" | "h4"): HTMLHeadingElement {
  const title = document.createElement(type);
  title.textContent = text;
  return title;

}

// un search para buscar los libros
//
export function createSearchInput(): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = "Buscar por titulo o por Autor";
  return input;
}


// necesito un Ul para pintar con li todos los libros
//
export function createList(): HTMLUListElement {
  const list = document.createElement("ul");
  list.className = "catalog";
  return list;
}

export function createBookItem(
  book: Book,
  onToggleFavorite: (id: number) => void,
  onDelete: (id: number) => void,
): HTMLLIElement {
  const item = document.createElement("li");
  const cover = document.createElement("img");
  cover.src = book.cover;
  cover.alt = `Portada de ${book.title}`;

  const title = document.createElement("strong");
  title.textContent = book.title;

  const details = document.createElement("span");
  details.textContent = `${book.author}, ${book.year}`;

  const favButton = document.createElement("button");
  favButton.type = "button";
  favButton.textContent = book.favorite ? "★ Favorito" : "☆ Favorito";
  //Accion del boton
  favButton.addEventListener("click", () => onToggleFavorite(book.id));

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Borrar";
  //accopm del boton borrar
  deleteButton.addEventListener("click", () => onDelete(book.id));

  //añaado al li item todo
  item.append(cover, title, details, favButton, deleteButton);
  return item;

}


export function createBookForm(): HTMLFormElement {
  const form = document.createElement("form");
  form.noValidate = true;

  const titleInput = document.createElement("input");
  titleInput.name = "title";
  titleInput.placeholder = "Titulo";
  titleInput.required = true;

  const authorInput = document.createElement("input");
  authorInput.name = "author";
  authorInput.placeholder = "Autor";
  authorInput.required = true;

  const yearInput = document.createElement("input");
  yearInput.name = "year";
  yearInput.type = "number";
  yearInput.placeholder = "Año";

  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Añadir";

  form.append(titleInput, authorInput, yearInput, button);

  return form;
}
