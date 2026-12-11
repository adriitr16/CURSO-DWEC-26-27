

//Crear una funcion que obtenga la media de las notas de los estudiantes

import type { Student } from "../types/student"

export function average(list: Student[]): number {
  const total = list.reduce((acc, e) => acc += e.grade, 0);
  return list.length !== 0 ? total / list.length : 0
}

//Comprobar si el alumno que le paso como parametro esta aprovado o no


export function isPassed(student: Student): boolean {
  return student.grade >= 5
}

export function passedSttudents(list: Student[]): Student[] {
  // return list
  // .filter((s) => s.grade >=5 )
  // .map((s) => s.name )

  return list.filter(isPassed)

}


