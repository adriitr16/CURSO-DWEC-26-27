import "./style.css"
import { createCard, getElement } from "./components/dom";
import { products } from "./services/products";


const app = getElement("#products", HTMLDivElement)

const ulProducts = document.createElement("ul")

// recorro products y voy generando con createCard una Li por cada objeto del array

// for (const p of products) {
//   ulProducts.append(createCard(p))
// }

// version 2
// version facil
// ulProducts.append(...products.map(p => createCard(p)))

//Lo mismo pero nivel dios
ulProducts.append(...products.map(createCard))

const liTotal = document.createElement("li")
liTotal.classList.add("card")
liTotal.classList.add("total")
const totalStrongText = document.createElement("strong")
totalStrongText.textContent = "Total: "
liTotal.append(totalStrongText)

const totalStrong = document.createElement("strong")
totalStrong.textContent = String(products.reduce((acc, p) => acc += p.price, 0))
liTotal.append(totalStrong)

ulProducts.append(liTotal)
app.append(ulProducts)

/*
 *  .append             --> añade al final
 *  .prepend            --> añade al principio
 *  .before             --> justo antes de
 *  .after              --> justo despues de
 *  .replaceWith(nuevo) --> en lugar de
 * */
