// @author Adrián Trujillo Ramiro
// @fecha 20/11/2026
// @modelo A
// Bloque A · Código heredado con 5 errores de tipo.
// Corrige cada error SIN usar any, as ni // @ts-ignore, y deja encima de cada
// corrección un comentario de una línea que explique el motivo.

export interface Hiker {
  name: string;
  age: number;
  email?: string;
}
//Solo falta por poner la propiedad age porque el email no es obligatorio(?)
export const guide: Hiker = { name: "Lucía", age: 20 };

//Pone que devuelve un number y el valor de la variable era un string
export const groupSize: number = 12;

export function emailDomain(hiker: Hiker): string {
  //Como email no es obligatorio tienes que comprobar que no sea undefined para mostrar el dominio.
  if (hiker.email != undefined) {
    return hiker.email.split("@")[1];
  }


  return "No existe ningun email.";
}
//Faltaba el valor inicial en este caso 0
export function totalAge(hikers: Hiker[]): number {
  return hikers.reduce((sum, hiker) => sum + hiker.age, 0);
}
//Le faltaba poner el tipo de objeto que quiere obtener.
export function hikerLabel(hiker: Hiker) {
  return `${hiker.name} (${hiker.age} años)`;
}
