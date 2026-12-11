
import { createProductItem, createSearchInput, createTitle, createUlList, getElement } from './components/dom'
import { initialProducts } from './services/products';
import './style.css'
import type { Product } from './types/product';

//declaraciones
const app = getElement("#app", HTMLDivElement)
const ulist = createUlList();
const searchInput = createSearchInput();


//incio de la aplicacion
app.append(createTitle("Productos: "), searchInput, ulist)


//hacemos un map de cada producto <li>
//y usaremos replaceChildren para reemplazar todos los elementos que tenga la lista(list)
//
// ulist.replaceChildren(...initialProducts.map(createProductItem));

//la libreta original
interface AppState {
  products: readonly Product[];
  search: string;
}

// 1.- Estado de la libreta. (Usamos let para modificarlo:)

let state: AppState = { products: initialProducts, search: "" }

// 2.- El render de la libreta y la copia de la pantalla

function render(): void {
  const text = state.search.trim().toLowerCase()
  const visible = state.products.filter((p) => p.name.toLowerCase().includes(text))

  const items = visible.map((product) => {
    const item = createProductItem(product)
    item.querySelector("button")?.addEventListener("click", () => {
      // ahora si que cambiamos la libreta y cambiamos otra vez
      state = { ...state, products: state.products.filter(p => p.id !== product.id) }
      render()
    })
    return item;
  })
  ulist.replaceChildren(...items)
}

searchInput.addEventListener("input", () => {
  state = { ...state, search: searchInput.value.trim().toLowerCase() }
  render()
})

render()




// ìnta los productos que reciba.

function paint(products: readonly Product[]): void {
  const items = products.map((product) => {
    const item = createProductItem(product)
    return item
  })

  ulist.replaceChildren(...items)
}

// Función que se ejecuta con cada pulsación de tecla que le de:
searchInput.addEventListener("input", () => {
  const text = searchInput.value.trim().toLowerCase()

  paint(initialProducts.filter((p) => p.name.toLowerCase().includes(text)))
})

paint(initialProducts)
