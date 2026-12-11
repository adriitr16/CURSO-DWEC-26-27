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
ulist.replaceChildren(...initialProducts.map(createProductItem));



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
