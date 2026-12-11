// Enunciado: Descripción del ejercicio
// Autor: Nombre y apellidos
// Investigación: Fuentes consultadas
//

export function firstRepeated(votes: string[]): string | undefined {

  const dni = new Set<string>();

  for (const voto of votes) {
    if (dni.has(voto)) {
      return voto
    }
    dni.add(voto)
  }
}
