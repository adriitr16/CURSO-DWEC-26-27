// 1.- Crear un type (cart.ts) llamado CartLine que tenga el id del producto y la cantidad a comprar (recuerda exportarlo)
// Funciones a hacer:
// añadir elementos al carrito
// borrar elementos
// obtener el total




export function adToCart(list: CartLine[], id: number): Cart {
  return list.map(p => p.productId === id ? { ...p, quantify: p.quantify + quan })

}
