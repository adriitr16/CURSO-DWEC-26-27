//1. Lecturas del termómetro
//Author: Adrián Trujillo Ramiro

const lecturas = ['21.5', '19', '', '23.5', 'error', '20']

function analizarLecturas(lecturas: string[]): {
validas : number
descartadas : number
media : string
suma : number
etiquetas : string []
}{

let validas = 0
let descartadas = 0
let suma = 0
let media = "0"
let etiquetas : string[] = []

for (const numero of lecturas){
  if(isNaN(Number(numero)) || numero === '' ){
    descartadas ++
  }else{
    validas ++

    const temperatura = Number(numero)
    suma += temperatura

    if(temperatura >= 23){
      etiquetas.push('Caluroso')
    }else{
      etiquetas.push('Fresco')
    }
  }
}

if (validas === 0){
  return {
    validas : 0, 
    descartadas,
    media : 'Sin datos',
    etiquetas
  }
}

media = (suma / validas).toFixed(1)

return {
  validas,
  descartadas,
  media,
  etiquetas
}
}

console.log(analizarLecturas(lecturas))
console.log(analizarLecturas([]))
console.log(analizarLecturas(['0']))

export function ejercicio01(): void {
  console.log(contarPorParidad(numeros))
}
