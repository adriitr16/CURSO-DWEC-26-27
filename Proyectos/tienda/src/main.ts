// Enunciado: Proyecto creacion de una tienda
// Autor: Adrián Trujillo Ramiro
// Investigación: 
//
//----------importaciones----------------
import type { Product } from "./types/product";
import { products } from "./data/products";
import { canBuy } from "./exercises/s01/ex05_can_buy";
import { byCategory } from "./exercises/s01/ex03_by_category";
import { priceOf } from "./exercises/s01/ex04_price_of";

//mostrar todos los productos

console.log("Catalogo de productos: ", products)

//mostrar el primer producto
const first: Product | undefined = products[0]
console.log("Primer producto: ", first)

//mostrar precio primer producto
console.log("Precio primer producto: ", products[0].price)
console.log("Precio primer producto: ", first.price)


console.log('ej03', byCategory(products, 'audio').map((p) => p.name));
console.log('ej03', byCategory(products, 'monitors').map((p) => p.name));
console.log('ej03', byCategory([], 'audio'));


console.log('ej04', priceOf(products, 3));
console.log('ej04', priceOf(products, 99));


console.log(
  'ej05',
  canBuy(products, 1, 2),
  canBuy(products, 1, 6),
  canBuy(products, 2, 1),
  canBuy(products, 99, 1),
  canBuy(products, 1, 0),
);

import type { products } from './data/products';
import { totalUnits } from './exercises/s02/ex01_total_units';
console.log('ej01', totalUnits(products), totalUnits([]));


// src/main.ts
import { uniqueTags } from './exercises/s06-practice/a-set';
console.log(uniqueTags([['ts', 'js'], ['js', 'css'], ['ts']]));
