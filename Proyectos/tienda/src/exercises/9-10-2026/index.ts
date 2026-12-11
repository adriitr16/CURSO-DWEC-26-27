//Crear una funcion que permita añadir productos a mi Data
//Restricciones:
//
//-------------------- Importaciones ------------------------

import { products } from "../../data/products";
import type { Product } from "../../types/product";
//-------------------- declaracion de variables y funciones ---------------------
// const copy = [...products]
const original = { name: 'teclado', price: 80 }
const other = original; //Asi no se hace una copia porque sino muta al original.
other.price = 0;
console.log(original.price)
//Si ambos estan apuntando para el mismo objeto lo mutan

export type NewProduct = Omit<Product, 'id'>; //***** <--- un utility type (tipo de utilidad)
//Crea un nuevo tipo igual que product pero sin id

// crear una funcion que me actualice el precio de los productos, le paso el id y el nuevo precio

function updatePrice(list: Product[], id: number, price: number): Product[] {
  return list
    .map(product => product.id === id ? { ...product, price } : product)
}

//actualizaciones parciales

type productChange = Partial<Omit<Product, 'id'>>;
//Se lee de dentro hacia fuera. -> quita el id de product y lo que queda lo hace opcional, ocn eto me aseguro que no se va a cambiar nunca el id

function updateProduct(list: Product[], id: number, changes: productChange): Product[] {

  return list
    .map(p => {
    reurn p.id === id ? { ...p, ...changes } : p
    })
}
//updateProduct(products, 1, {stock:10, name: 'Teclado Gaming', cat : 'Teclado'})

// CRUD <---- C create, R Read, U update, D Delete

function deleteProduct(list: Product[], id: number): Product[] {
  return list.filter(p => p.id !== id)
}

// Ejercicios
//
// 1.- Crear un type (cart.ts) llamado CartLine que tenga el id del producto y la cantidad a comprar (recuerda exportarlo)
// Funciones a hacer:
// añadir elementos al carrito
// borrar elementos
// obtener el total


// --------------------- Inicio de la aplicación ------------------------


// const copy = {...original} //Así se hace una copia
// {...copy, price: 50} -> cambia el precio


