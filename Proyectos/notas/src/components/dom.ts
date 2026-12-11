import type { Product } from "../types/products"
import { mountClickCounter } from "../utils/counter";

export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error('No se encuentra ${selector} o no es del tipo esperado');
  }
  return element;
}

export function createCard(p: Product): HTMLLIElement {

  const li = document.createElement("li")
  li.classList.add("card")
  if (p.stock === 0) li.classList.add("card-agotado")
  //creo etiqueta name
  const name = document.createElement("span")
  name.textContent = p.name
  //creo etiqueta price
  const price = document.createElement("span")
  price.classList.add("card-price")
  price.textContent = `${p.price} $`

  li.append(name, price)
  return li

}

//Crear una funcion que genere etiquetas con el texto que le paso como parametro y con un array de clases
export function createEtiqueta(text: string, cssArray: Array): HTMLSpanElement {
  const span = document.createElement("span")
  span.classList.add(...cssArray)
  span.textContent = text
  return span
}

// Crear un contador de clicks usando button, etiqueta y boton de reseteo
const section = document.createElement("section")
const boton = document.createElement("button")
const reset = document.createElement("reset")
boton.textContent = "Clicks: 0"
reset.textContent = "Reset"
section.append(boton)
app.append(<hr>)
app.append(section)
boton.classList.add("btn-cont")
section.append(boton, reset)
mountClickCounter(boton, reset)


