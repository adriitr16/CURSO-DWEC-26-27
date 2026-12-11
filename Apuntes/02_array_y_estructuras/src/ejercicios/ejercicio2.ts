// Enunciado: Ejercicios repaso de métodos de los arrays
// Autor: Adrián Trujillo Ramiro
// Investigación: Fuentes consultadas
//

const notas: number[] = [6, 8, 4, 9, 7];

//funcion que muestre todas las notas
function showNotes(notas: number[]) {
  for (const nota of notas) {
    console.log(nota)
  }
}

//funcion que calcule la media de las notas
function mediaNotas(notas: number[]) {

  let suma: number = 0;

  for (const notaSumada of notas) {
    suma = notaSumada + suma;
  }

  return suma / notas.length
}

//funcion que muestre la mayor nota y su posicion
function notaAlta(notas: number[]) {
  let nAlta = 0;
  let posicion = 0;
  for (const nota of notas) {
    if (nota > nAlta) {
      nAlta = nota
      posicion = notas.indexOf(nota)
    }
  }

  return { nAlta, posicion }

  //funcion que calcule la mediana de las notas
  function notaMediana(notas: number[]) {
    for (const notaMediana of notas) {
      if (notas.indexOf(notaMediana) = notas.length / 2) {
        console.log("La nota mediana es: " + notas[notaMediana])
      }
    }
  }


  //funcion que devuelva un array con notas junto con la nota pasada como parametro
  const notaAñadida = 8;
  function añadirNota(notas: number[], notaAñadida: number) {
    return [...notas, notaAñadida]
  }

  //funcion que elimina una nota, recibe el array de notas y como segundo parámetro 1 o -1 es 1, elimina la primera posicion del array y devuelve una copia, si es -1 elimina la ultima posicion del array y  devuelve una copia. NO MUTAMOS EL ARRAY FRL PARAMETRO y lo demostramos haciendo un control.log() del array del parametro para asegurar que no lo has mutado
  function eliminarNota(notas: number) {

  }




  export function ejercicio2(): void {
    // console.log(notes)
    showNotes(notas)
    mediaNotas(notas)
    notaAlta(notas)
    //notaMediana(notas)
    notaAñadida(notas)
    //eliminarNota(notas)
  }
