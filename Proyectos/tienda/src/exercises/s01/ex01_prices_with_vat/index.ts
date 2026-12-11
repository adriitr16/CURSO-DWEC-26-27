// Enunciado: Ejercicio de sacar el precio con iva a los productos
// Autor: Adrián Trujillo Ramiro
// Investigación:
//

//importamos
import type { Product } from "../../../types/product";

const VAT = 0.21

//Recibe una lista de productos y promete devolver una lista de numeros con el precio incluyendo el iva

export function pricesWithVat(myProducts: Product[]): number[] {
  return myProducts.map(product => Math.round(product.price * (1 + VAT)))
}
