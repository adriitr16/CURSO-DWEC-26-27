
const phones = new Map<string, string>();

phones.set('Ana', '660152604')
phones.set('Pedro', '660152463')
phones.set('Oscar', '660134504')
phones.set('Nayara', '660152335')

console.log(phones.size) //4
console.log(phones.get('Oscar')) //Devuelve su numero
console.log(phones.get('Adrian')) // <--- undefined (hay que validar si el dato existe)

// notas de una clase 


const notas = new Map<string, number>([
  ['Ana', 9],
  ['Mario', 5],
  ['Andres', 4],
]);

//Funcion que añada usuarios al map

export function addUser(name: string, nota: string): string {
  if (nota >= 0 && nota <= 10) {
    notas.set(name, nota)
    return console.log("Usuario añadido")
  } else {
    return console.log("Nota invalida")
  }
}

//Funcion de añadir nota
export function addGrade(name: string, grade: number): Map<string, number> {
  return notas.has(name) ? notas : notas.set(name, grade);
}


//Funcion para obtener la nota del usuario

export function gradeOf(name: string): string {

  if (notas.get(name) === undefined) {
    return console.log('No tiene nota');
  } else {
    return console.log(`La nota es ${notas.get(name)}`;
  }
  //return notas.get(name) ?? console.log('No tiene nota');
}

console.log(gradeOf('Andres'))

//Sacar los votos de un delegado
export function countVotes(votes: string[]): Map<string, number> {
  const count = new Map<string, number>();
  for (const vote of votes) {
    const previus = count.get(vote) ?? 0
    count.set(vote, previus + 1)
  }
  return count;
}

//Agrupar alumnos por clase tengo una lista de alumnos y cada uno es de un grupo 2DWEC-A o 2DWEC-B
//Construir un namesGroup que devuelva cada grupo con sus alumnos respectivos

interface Student {
  name: string;
  group: string;
}

const students = [
  { name: 'Ana', group: '2A' }
    { name: 'Manuel', group: '2B' }
    { name: 'Dani', group: '2A' }
    { name: 'Marta', group: '2B' }


]

export function namesGroup(estudiantes: Student[]): Map<string, string[]> {
  const groups = new Map<string, string[]>();
  for (const alumno of estudiantes) {
    const current = groups.get(alumno.group) ?? []
    groups.set(alumno.group, [...current, alumno.name]);
  }
  return groups
}

for (const [group, name] of namesGroup(students)) {
  console.log(`Grupo: ${group} Estudiante: ${name}`)
}

// closures

function hello(name: string): string {
  return `Hola ${name}`;
}

const fHello = hello;

console.log(fHello('Ana'));

