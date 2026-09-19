//EJERCICIO 1 JAVA SCRIPT


/*
console.log("Hola mundo")

//tipos de datos en JS 
//
//String sirve con('', "", ´´)
//Number
//var, let y const "NOMBRES QUE PONDREMOS A LAS VARIABLES"
console.log(`Hola a tod@s`)
let nombre = "Adrián"
let apellidos = "TR"
let aniosTrabajo = 3
console.log(`Hola, me llamo ${nombre} ${apellidos} y llevo trabajando ${aniosTrabajo} años.`)
console.log(typeoff(String(aniosTrabajo)))
console.log(typeoff(Number(apellidos)))

//validaciones basicas == ===
// == <-- significa si el valor de la izquierda es igual al valor de la derecha
// === <-- significa si el valor y tipo de la izquierda coincide con el valor y tipo de la derecha

'5' === 5 //false 
'5' == 5 //true 

//ternarias: evaluacion_expresion ? verdadero : falso 
const edad = "23"
edad > 18 ? console.log("Eres mayor de edad") : console.log("Eres menor de edad")
*/

//Dada la edad, los minutos y los segundos. 
//Comprobad si la edad es un numero positivo y mayor que 18 y
//2º comprobar si la hora y los minutos son valores validos dentro de mi sistema de numeracion

const edad = 30
const minuto = 15
const hora = 11

edad > 18 ? console.log("Es usted mayor de edad") : console.log(`No es mayor de edad, le faltan: (${edad}-18)`)
minuto > 1 && hora<=12 ? console.log("La hora es apta") : consola.log("No es apta la hora")
minuto >= 0 && minuto<=59 ? console.log("Los minutos son aptos") : consola.log("No son aptos los minutos")
