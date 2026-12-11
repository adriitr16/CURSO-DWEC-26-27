// @author Adrián Trujillo Ramiro
// @fecha 20/11/2026
// @modelo A
// Bloque C · Componentes: funciones que reciben datos y DEVUELVEN un elemento.
// No leen el estado ni añaden nada a la página (eso lo hace main.ts).
// Los nombres, parámetros y tipos de retorno son obligatorios: escribe el cuerpo.
// El HTML exacto que debe generar cada una está al principio de style.css.

import type { Trail } from "../types/trail";

// Busca un elemento con querySelector y comprueba que es del tipo pedido.
// Si no existe o no es de ese tipo, lanza un Error con un mensaje claro.
export function getElement<T extends Element>(selector: string, type: new () => T): T {

  const element = document.querySelector(selector);

  if (!(element instanceof type)) {
    throw new Error(`No se encuentra el tipo de ${element}`);
  }

  return element;
}

// <h1> con el texto recibido.
export function createTitle(text: string): HTMLHeadingElement {
  const title = document.createElement("h1");
  title.textContent = text;
  return title;
}

// <input type="search"> con placeholder "Buscar por nombre o provincia".
export function createSearchInput(): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = "Buscar por nombre o provincia";
  return input;
}

// <form> con cinco <label>Texto <control></label> (name: name, province, km,
// elevation y difficulty) y un <button type="submit">Añadir ruta</button>.
// El <select> de dificultad lleva una opción "Elige..." con valor "" y una por
// cada valor de DIFFICULTIES (impórtalo de ../services/trails).
// El <p> del error NO va aquí: lo añade main.ts.
export function createTrailForm(): HTMLFormElement {
  const form = document.createElement("form");
  const name = document.createElement("input");
  const province = document.createElement("input");
  const km = document.createElement("input");
  const elevation = document.createElement("input");
  const difficulty = document.createElement("select");
  difficulty.textContent = "Elige...";
  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Añadir ruta";
  form.append(name, province, km, elevation, difficulty, button);
  return form;
}

// <ul class="trails"> vacía: render() la rellenará.
export function createList(): HTMLUListElement {
  const ul = document.createElement("ul");
  ul.className = "trails";
  ul.classList = "trails";
  return ul;
}

// Un dato del panel: <p><span>etiqueta</span><strong>valor</strong></p>
export function createStat(label: string, value: string): HTMLParagraphElement {
  const p = document.createElement("p");
  const span = document.createElement("span");
  span.textContent = label;
  const strong = document.createElement("strong");
  strong.textContent = value;
  p.append(span, strong);
  return p;
}

// La tarjeta de una ruta: <li data-id data-difficulty> con img, strong, span,
// small y dos botones (toggle y delete). Mira la tabla del enunciado.
export function createTrailCard(trail: Trail): HTMLLIElement {
  const li = document.createElement("li");
  li.textContent = `${trail.id} - ${trail.difficulty}`;

  const img = document.createElement("img");
  img.textContent = "src = trail.image, alt = nombre de la ruta";

  const strong = document.createElement("strong");
  strong.textContent = trail.name;

  const span = document.createElement("span");
  span.textContent = `${trail.province} · ${trail.km} km · ${trail.elevation}`;

  const small = document.createElement("small");
  small.textContent = trail.difficulty;

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.textContent = trail.done ? "Hecha" : "Pendiente";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.textContent = "Borrar";

  li.append(img, strong, span, small, toggleBtn, deleteBtn);
  return li;
}
