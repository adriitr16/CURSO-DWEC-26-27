// @author Adrián Trujillo Ramiro
// @fecha 20/11/2026
// @modelo A
// Estado, render() y eventos. Regla: un evento cambia el estado,
// guarda si cambia la lista y llama a render(). Nunca toca la pantalla.

import { createList, createSearchInput, createTitle, createTrailForm } from "./components/dom";
import "./style.css";

// ---------------------------------------------------------------------
// Bloque C · Montaje: crea los elementos fijos y añádelos a #app UNA vez,
// en este orden: título, buscador, formulario (con su <p> de error al
// final), <p class="counter">, <section class="stats"> y la lista.
// ---------------------------------------------------------------------
const titulo = createTitle("Rutas de senderismo");
const search = createSearchInput();
const form = createTrailForm();
const p = document.createElement("p");
p.className = "counter";

const section = document.createElement("section");
section.className = "stats";

const ul = createList();
ul.classList = "trails";
ul.className = "trails";

// ---------------------------------------------------------------------
// Bloque C · Estado: let state: AppState = { ... }
// ---------------------------------------------------------------------

// ---------------------------------------------------------------------
// Bloque C · render(): lista, contador y panel.
// ---------------------------------------------------------------------

// ---------------------------------------------------------------------
// Bloque D · Eventos de la lista (delegación) y buscador.
// ---------------------------------------------------------------------

// ---------------------------------------------------------------------
// Bloque E · Formulario de alta.
// ---------------------------------------------------------------------

// Al final: render();
