//CREAMOS UNA FUNCION QUE NOS PASAN UN NUMERO COMO PARAMETRO Y DECIMOS SI ES MAYOR O MENOR DE 10
//

const greaterThan10 = (n: number): boolean => n >= 10;
const greaterThan20 = (n: number): boolean => n >= 20;


//fabriquemos una funcion que pueda generar a otras.

// 1. Typemos una funcion : type nombre_funcion = (parametros equipados) => tipo_valor_devuelto

type NumberCheck = (n: number) => boolean;

function greaterThan(limit: number): NumberCheck {
  function check(n: number): boolean {
    return n >= limit
  }
  return check
}
//Defines los limites con la primera funcion
const greaterThan_10 = greaterThan(10)
const greaterThan_20 = greaterThan(20)
const greaterThan_30 = greaterThan(30)
//Si a alguna variable de las de arriba que te devuelve una funcion le pones asi 
console.log(greaterThan_30(40)); //se ejecuta la segunda funcion gracias a la primera comprobando que el numero que le pasas por parametro(40)
//sea mayor o igual que el limite definido(30) y devolviendo un booleano, en este caso TRUE


const nums = [-2, 3, 4, -5, 6];

const greaterThan_3 = greaterThan(3);

for (n of nums) {
  if (greaterThan_3(nums)) {
    console.log(n)
  }
}

console.log(nums.filter(greaterThan_3)) //Esto devolvería el siguiente array [3, 4, 6]


//  crear una funcion fabrica que le pase 2 valores y genere verdadero o falso si el valor pedido esta entre esos 2 valores sin incluirlos
//ejemplo: between10and20 --> createBetween(zzzz, xxxx)
//

function createBetween(min: number, max: number): NumberCheck {

  return (n: number): boolean => n > min && n < max
  // function check(n:number): boolean{
  // return (n>min)&&(n<max)
  // }
  // return check
}

const between10and20 = createBetween(10, 20)

console.log(between10and20(15)) //Devolvería true

