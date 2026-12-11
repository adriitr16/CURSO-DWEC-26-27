//Funcion fabrica que genera saludos
//

function makeGreeter(gree: string): (name: string) => string {
  return (name) => `${gree} - ${name}`
}

const morning = makeGreeter('Buenos Dias')
const evening = makeGreeter('Buenas Noches')

console.log(['Ana', 'Luis', 'Pablo'].map(morning))
//muestra por pantalla buenos dias - nombre, coge cada nombre interaccion por iteraccion no hace falta poner morning()


//Conversor de diferentes unidades

function makeConverter(factor: number): (value: number) => number {
  return (value) => value * factor;
}

const kmToMiles = makeConverter(0.621)
const eurosToDollars = makeConverter(1.08)

console.log(kmToMiles(10)) //Devuelve 10km en millas
console.log(eurosToDollars(100)) //Devuelve 100 euros en dolares

// Crear un marcador de cualquier competición
//

function makeScoreBoard(): { scoreHome: () => void; scoreAway: () => void; result: () => string } {
  //Declaro las variables que acumulan las puntuaciones del home y del away
  let home = 0;
  let away = 0;
  return {
    scoreHome: () => { home += 1 },
    scoreAway: () => { away += 1 },
    result: () => `${home} -- ${away}`
  }
}

const granadaToMalaga = makeScoreBoard()

granadaToMalaga.scoreHome()
granadaToMalaga.scoreHome()
granadaToMalaga.scoreAway()
console.log(granadaToMalaga.result())
