//1-	CREAR UNA FUNCION QUE MIENTRAS SEA TRUE COMPRUEBE TODOS LOS NUMEROS DE UN ARRAY PASADO
//COMO PARAMETRO GUARDE LOS POSITIVOS EN UN ARRAY LLAMADO POSITIVOS, LOS NEGATIVOS EN UNO
//LLAMADO NEGATIVOS Y CALCULE LA SUMA DE CADA UNO DE LOS ARRAYS

function clasificarNumeros(datos: number[]) {
  const positivos: number[] = []
  const negativos: number[] = []
  let sumaPositivos: number = 0
  let sumaNegativos: number = 0

  // Recorremos todos los elementos del array
  for (const numero of datos) {
    if (numero > 0) {
      positivos.push(numero)
      sumaPositivos += numero // Forma corta de: sumaPositivos = sumaPositivos + numero
    } else if (numero < 0) {
      negativos.push(numero)
      sumaNegativos += numero
    }
  }

  // El return va FUERA del bucle for
  return {
    positivos,
    negativos,
    sumaPositivos,
    sumaNegativos
  }
}
const datos: number[] = [1, -10, 25, 11, 9, 5, -6, 8, -5, 9, 12, -10]

const resultado = clasificarNumeros(datos)

console.log(`Los positivos son: ${resultado.positivos}`)
console.log(`Los negativos son: ${resultado.negativos}`)
console.log(`La suma de los positivos: ${resultado.sumaPositivos}`)
console.log(`La suma de los negativos: ${resultado.sumaNegativos}`)
