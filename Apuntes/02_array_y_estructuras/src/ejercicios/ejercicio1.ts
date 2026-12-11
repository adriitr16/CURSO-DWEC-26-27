// Enunciado: Ejercicio uso de arrays y tipado
// Autor: Adrián Trujillo Ramiro
// Investigación: Fuentes consultadas
//

//como tipábamos un array:
const activos: boolean[] = [true, false, true, true];
const nombres: string[] = ["pepe", "luis", "carlos"];

//nueva forma:
const edades: Array<number> = [12, 22, 18];

const precios = [65, 34, 23];
console.log(typeof precios); //devuelve el tipo en este caso number

//arrays con mas de un tipo
const valores: (string | number)[] = ["Ana", 25, "Luis", 56];

// cómodo pero para empezar mejor no
const persona: [string, number] = ["Ana", 25];

//leer elementos
console.log(nombres[0]); // devuelve pepe
nombre[0] = "Doon Pepe";

// insertar y eliminar en ultimo  y primer lugar
// el metodo push muta el array (modifica el contenido, algo prohibido en React)
nombres.push("Adrian") //añade adrian al array
//eliminamos el ultimo elemento de un array
nombres.pop(); // <---- devuelve el array modificado tambien
//añadir al comienzo del array, primer lugar
nombres.unshift("Pedro"); //devuelve la nueva longitud
//eliminar del comienzo del array
nombres.shift();

//metodos que mutan y no mutan un array
//
//pusch(), pop(), shift(), unshift(), splice(), sort(), reverse() <-- mutan el array (lo modifican)

//metodo slice() <-- devuelve una parte del array sin mutar el array *****
const numeros: number[] = [10, 20, 30, 40, 50];
const parte: Array<number> = numeros.slice(1, 4); // devuelve [20, 30, 40] <--- coge la primera posicion(el 1) pero no coge la ultima posición(el 4)

//metodo splice <--- elimina, añade y sustituye elemento del array
numeros.splice(1, 2) // <-- el array se quedaría como :[10, 40, 50] pero mostraría el array con lo borrado: [20, 30]

//copiar arrays spread operator ***************
const num: number[] = [1, 2, 3];
const copia: number[] = [...num] // <-- tiene una copia con [1,2,3]
const copia2: number[] = [...num, 6] // <--- está creando un array igual que num y ademas añadiendo el numero 6 al final
const copia2: number[] = [1, ...num, 6] // <--- está creando un array igual que num y ademas añadiendo el numero 6 al final y el 1 al principio

// recorrer un array:
// for(let i=0; i<num.length; i++)

//for of cuando solo queremos el valor
for (const precio of precios) {
  console.log(precio)
}

// forEach() Se usa mucho en React
// se usará cada vez que queramos hacer algo con cada uno de los elementos de un array
// se parece al map, pero el map es mas potente en muchos caso
precios.forEach((precio: number, indice: number) => {
  console.log(`Precio elevado al cuadrado: ${precio ** 2} - Posicion: ${indice}`)
})


//métodos que usan funciones callback
//forEach(), mpa(), filtter(), find() <--- ***** muy importantes para react
//un callback es una funcion por tanto esos metodos reciben como parametro una funcion


