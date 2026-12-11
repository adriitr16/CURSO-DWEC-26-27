//EJERCICIO 1
function celsiusToKelvin(celsius){

let kelvin = celsius + 273.15
return kelvin
}

function kelvinToCelsius2(kelvin){
return celsius + 273.15
}

const celToKel = (celsius) => {
return celsius + 273.15
}

const cToK = ( c ) => c + 273.15

//EJERCICIO 2
let numero1 = Number(prompt("Dame un numero"))
let numero2 = Number(prompt("Dame otro numero"))

if(numero1>numero2){
  console.log("El numero "+numero1+" es mayor que el numero "+numero2)
}else if(numero1<numero2){
  console.log("El numero "+numero2+" es mayor que el numero "+numero1)
}else{
console.log("Son iguales")
}

//EJERCICIO 3
let celsius = Number(prompt("Dame un numero en grados celsius"))

if(Number.isNaN(celsius)){
    console.log("El dato que has introducido no es un numero")
}else{

    function celsiusToKelvin(celsius){
        let kelvin = celsius + 273.15
        return kelvin
    }

    function kelvinToCelsius(kelvin){
        return kelvin - 273.15
    }

    let kelvin = celsiusToKelv

    console.log(kelvin)
    console.log(kelvinToCelsius(kelvin))
}

