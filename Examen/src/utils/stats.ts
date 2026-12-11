// @author Adrián Trujillo Ramiro
// @fecha 20/11/2026
// @modelo A
// Bloque B · Funciones de cálculo. NO cambies los nombres ni los parámetros:
// se corrigen ejecutándolas con datos de prueba.
// Son puras: no tocan el DOM, no leen el estado y no modifican la lista.
// Cada función devuelve ahora un valor provisional para que la app arranque.

import type { Trail } from "../types/trail";

// B1 · Suma de los km de todas las rutas. Lista vacía: 0.
export function totalKm(trails: readonly Trail[]): number {
  return 0; // TODO
}

// B2 · Desnivel medio redondeado al entero más cercano. Lista vacía: 0.
// Documentación JSDoc obligatoria (bloque A).
/**
 *  Calcula la media de las elevaciones de los viajes.
 * @param trails Descripción
 * @returns Devuelve un number redondeado con la media.
 */
export function averageElevation(trails: readonly Trail[]): number {
  return 0; // TODO
}

// B3 · La ruta con más desnivel. Empate: la primera. Lista vacía: undefined.
// Documentación JSDoc obligatoria (bloque A).
/**
 *  Calcula la ruta con más desnivel.
 * @param trails Descripción
 * @returns Devuelve la ruta o undefined
 */
export function hardestTrail(trails: readonly Trail[]): Trail | undefined {
  return undefined; // TODO
}

// B4 · Rutas cuyo nombre o provincia contienen el texto, sin distinguir
// mayúsculas e ignorando los espacios del principio y del final. Texto vacío: todas.
export function searchTrails(trails: readonly Trail[], text: string): Trail[] {
  return [...trails]; // TODO
}

// B5 · Provincias sin repetir (usa un Set), ordenadas alfabéticamente.
export function uniqueProvinces(trails: readonly Trail[]): string[] {
  return []; // TODO
}
