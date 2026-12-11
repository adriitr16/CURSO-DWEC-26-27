import { products } from "./data/products";

//Metodos de repaso.
//

//Filter
products
  .filter(product => product.stock > 3) //Devuelve un array con los productos q su id sea mas grande que 3

//Añadiendo un Map
products
  .filter(product => product.stock > 3)
  .map(product => product.name) //Devuelve un array con el nombre de los productos q su id sea mas grande que 3
  .some(name => name === 'Auriculares') //Con el some devolveria true o false si contiene el nombre indicado
//si en vez de some es .every es false porque todos los productos no se llaman igual
//si pones .includes es si está en algun lugar del array asique devolvería true
//.indexOf te devuelve o la posicion de lo que estas buscando o -1 si no lo ha encontrado

//---------------------------------------------------------------------------------------------------------

products
  .find(product => product.category === 'peripherals') //Da el producto que cumple eso, pero solo el primero que ve

//---------------------------------------------------------------------------------------------------------

//Reduce
console.log(products[0]?.vat) //Comprueba si está la clave vat, si no está devuelve undefined


//---------------------------------------------------------------------------------------------------------


console.log(products[0]?.vat ?? "No existe la clave")


  si lo de la izquierda es null o undefined ?? entonces devuelve esto

//---------------------------------------------------------------------------------------------------------

//Calcular el valor total de todos mis productos (Suma de precio * Stock)
let total = 0
for (const p of products) {
  total += p.price * p.stock
}

// Estructura reduce: [].reduce((Acumulador, Elemento_que_itera, posicion, Array_de_partida) =>  ,valor_inicial)
// Esto siempre va a devolver lo que sea de tipo el valor inicial, si es un numero de tipo number si es [] un array...
products.reduce((totalProductsValue, product) => totalProductsValue + product.price * product.stock, 0)



