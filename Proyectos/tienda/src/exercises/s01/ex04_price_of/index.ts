import type { Product } from '../../../types/product';

export function priceOf(list: Product[], id: number): number | null {
  const product = list.find(product => product.id === id);

  if (product === undefined) {
    return null;
  }

  return product.price;
}

// Pregunta · ¿Por qué no es buena idea devolver 0 cuando el producto no existe ?
// Respuesta: Porque 0 podría ser el precio de un producto
