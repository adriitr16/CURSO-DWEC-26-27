import type { Game } from "../types/game";

//componente 1 - getElements

export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);

  if (!(element instanceof type)) {
    throw new Error(`No se encuentra ${selector} o no es del tipo indicado.`);
  }

  return element;
}

//createTitle
export function createTitle(text: string, type: string): HTMLHeadingElement {
  const title = document.createElement(type);
  title.textContent = text;
  return title;
}

//buscador
export function createSearchInput(): HTMLInputElement {
  const search = document.createElement("input");
  search.type = "search";
  search.placeholder = "Buscar por titulo o plataforma";
  return search;
}


// ul
export function createList(): HTMLUListElement {
  return document.createElement("ul");
}

// formulario
export function createGameForm(): HTMLFormElement {
  const form = document.createElement("form");

  const titleInput = document.createElement("input");
  titleInput.name = "title";
  titleInput.placeholder = "Titulo";
  titleInput.required = true;

  const plataformSelect = document.createElement("select");
  plataformSelect.name = "plataform";

  ["PC", "Switch", "PlayStation"].forEach((plataform) => {
    const option = document.createElement("option");
    option.value = plataform;
    plataformSelect.appendChild(option);
  });

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Añadir";

  form.append(titleInput, plataformSelect, button);
  return form;
}

// parrafo de resumen

export function createResume(played: number, total: number): HTMLSpanElement {
  const span = document.createElement("span");
  span.textContent = `Jugados: ${played} de ${total}`;
  return span;
}


// lista de juegos

export function createGameItem(
  game: Game,
  onPlayed: (id: number) => void,
  onDelete: (id: number) => void
): HTMLLIElement {
  const item = document.createElement("li");

  const titleItem = document.createElement("title");
  titleItem.textContent = `${game.title} (${game.platform})`;

  const playedButton = document.createElement("button");
  playedButton.type = "button";
  playedButton.textContent = game.played ? "Jugado" : "Pendiente";
  playedButton.addEventListener("click", () => onPlayed(game.id));

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Eliminar";
  deleteButton.addEventListener("click", () => onDelete(game.id));

  item.append(titleItem, playedButton, deleteButton);
  return item;
}
