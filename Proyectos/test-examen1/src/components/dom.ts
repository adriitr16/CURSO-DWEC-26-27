import type { Product } from "../types/product"

//funcion que comprueba si existe y es del tipo pedido
export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector)
  if (!(element instanceof type)) {
    throw new Error("Error en el selector de tipos")
  }
  return element
}

// componente1 : recibe un texto y devuelve un <h1>

export function createTitle(text: string): HTMLHeadingElement {
  const title = document.createElement("h1")
  title.textContent = text
  return title
}

// componente2 : 


export function createSearchInput(): HTMLInputElement {

  const input = document.createElement("input")
  input.type = "search"
  input.placeholder = "Buscar Producto ..."
  return input
}

// componente 3: un <ul> vacio

export function createUlList(): HTMLUListElement {
  return document.createElement("ul")
}

// 4º componente: recibe un producto y devuelve su li bonito

export function createProductItem(product: Product): HTMLLIElement {
  const item = document.createElement("li")
  const text = document.createElement("span")
  text.textContent = `${product.name}---${product.price.toFixed(2)}€`
  const button = document.createElement("button")
  button.type = "button"
  button.textContent = "Borrar"

  item.append(text, button)
  return item
} 
