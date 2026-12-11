import type { products } from '../../../data/products';
import type { Category, Product } from '../../../types/product';

export function byCategory(list: Product[], category: Category): Product[] {
  list.filter(products => products.category === category)
}

// Pregunta · ¿Qué devuelve byCategory([], 'audio')?
// Resultado: Te devolvería un array vacio
// ¿Da error o devuelve algo con sentido? ¿Por qué?: Te devuelve un array vacio, porque literalmente la funcion te devuelve un array con los productos de esa categoria y si no hay pues te da uno vacio, por eso no da error
