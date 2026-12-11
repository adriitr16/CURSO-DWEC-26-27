import { products } from "../../data/products";

products
  .map(p => p.category) //Devuelve un array con todas las categoría de producto (habrá categorias repetidas)
//solucion : usaar un Set para que no se repitan las categorias
//
//no usa posiciones (la primera que te de no tiene porque ser la primera)
//
//como se declara: new Set<tipo>();
const tags = new Set<string>();

//como se añade
tags.add('Ciencia Ficcion');
tags.add('Terror');
tags.add('Terror'); //-> SOLO LO GUARDARÍA UNA VEZ
tags.add('Terror');

tags.size //Para saber el tamaño

//Comprobar si esta dentro del set un elemento

tags.has('Terror'); //-> devuelve true

//Para borrar
tags.delete('Terror'); //Si existe lo borra y devuelve true | si no existe no lo borra obviamente es false

const categoriasNoRepetidas = new Set<string>(...products.map(p => p.category)) //Quita los repetidos del primer ejemplo del array

// EJERCICIOS:
// CREAR UNA FUNCION QUE LE PASE COMO PARAMETRO UN ARRAY DE NUMEROS Y DEVUELVA TRUE O FALSE SI HAY REPETIDOS.

export function hasDuplicates(ids: number[]): boolean {
  return new Set(ids).size !== ids.length
}

hasDuplicates([3, 4, 2, 1, 3, 4, 5]) // <-- Devuelve true porque hay repetidos

// EJEMPLIFIQUEMOS CON UN SET UNA LISTA DE PELÍCULAS YA VISTASS
//Crear una funcion llamada firstView que reciba un array de ids de peliculas y que devuelva un number o undefined con la primera pelicula repetida o que he visto mas de una vez

export function firstView(ids: number[]): number | undefined {
  const see = new Set<number>()

  for (const id of ids) {
    // if(see.has(id)) return ids
    // see.add(id)

    see.has(id) ? ids : see.add(id)
  }
  return undefined;
}

firstView([4, 3, 2, 6, 2, 7])
