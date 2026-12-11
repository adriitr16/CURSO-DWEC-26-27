// Enunciado: Descripción del ejercicio
// Autor: Nombre y apellidos
// Investigación: Fuentes consultadas
//

export function uniqueTags(posts: string[][]): string[] {
  return [...new Set<string>(posts.flat())];
}

