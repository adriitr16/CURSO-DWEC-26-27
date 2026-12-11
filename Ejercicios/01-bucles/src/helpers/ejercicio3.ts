//EJERCICIO USO DE FILTER MAP Y OTROS EN TYPESCRIPT
//CREAR UN PROGRAMA QUE MUESTRE EL NOMBRE DE TODOS LOS ALUMNOS CALCULE LA NOTA MEDIA DE CADA ALUMNO, 
//MOSTRAR ALUMNO CON NOTA MEDIA MAS ALTA , CALCULAR LA MEDIA GLOBAL DE LA CLASE USANDO LA SIGUIENTE DATA:
//
// {nombre: "Luis", edad: 22, notas: [3, 4, 5, 3] }
// {nombre: "Adrian", edad: 20, notas: [7, 8, 6, 9] }
// {nombre: "Oscar", edad: 19, notas: [5, 7, 8, 6] }
// {nombre: "Nayara", edad: 20, notas: [6, 8, 7, 5] }
//
//PARA DECLARAR TIPOS DE OBJETOS EN TYPESCRIPT USO TYPE Y EL OBJETO COMIENZA SIEMPRE EN MAYUSCULA

//--------DECLARACION DE TIPOS-------

type Alumno = {
  nombre: string;
  edad: number;
  notas: number[];

}

//----------------declaracion de variables-----------------------

const alumnado : Alumno[] = [ 
 {nombre: "Luis", edad: 22, notas: [3, 4, 5, 3] },
 {nombre: "Adrian", edad: 20, notas: [7, 8, 6, 9] },
 {nombre: "Oscar", edad: 19, notas: [5, 7, 8, 6] },
 {nombre: "Nayara", edad: 20, notas: [6, 8, 7, 5] }
]

 //obten los nombres de todos los alumnos
 
 function obtenerNombres(alumnos : Alumno[]){
// El metodo map recorre todo el array, la estructura hay que aprenderla.
  return alumnos.map( (alumno) => alumno.nombre)
 }

 const obtenerNombresV2= (alumnos: Alumno[]) =>  alumnos.map( (alumno) => alumno.nombre)


 //inicializar el ej
console.log("El nombre de los alumnos es: ")
 console.log(obtenerNombres(alumnado))

 function obtenerEdad(alumnos : Alumno[]){
  return alumnos.map( (alumno) => alumno.edad )
 }

 const obtenerEdadV2= (alumnos: Alumno[]) => alumnos.map( (alumno) => alumno.edad )

function mediaNotas(alumnos: Alumno[]): number {
  // 1. Usamos flatMap para juntar todas las notas de todos los alumnos en una sola lista
  let notas = alumnos.flatMap((alumno) => alumno.notas)

  // Si no hay notas, devolvemos 0 para evitar dividir entre cero (NaN)
  if (notas.length === 0) return 0

  // 2. Sumamos todas las notas usando la variable 'notas'
  let sumaTotal = notas.reduce((acumulador, nota) => acumulador + nota, 0)

  // 3. Calculamos la media dividiendo la suma entre el total de notas
  let media = sumaTotal / notas.length

  return media
}
