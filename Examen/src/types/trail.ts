// @author Adrián Trujillo Ramiro
// @fecha 20/11/2026
// @modelo A
// Bloque A · Tipos de la aplicación. Escribe y exporta aquí:
//   - type Difficulty: solo puede valer "fácil", "media" o "difícil".
export type Difficulty = "fácil" | "media" | "difícil";

//   - interface Trail: id (solo lectura), name, province, km, elevation,
export interface Trail {
  id: Readonly<number>;
  name: string;
  province: string;
  km: number;
  elevation: number;
  difficulty: Difficulty;
  image: string;
  done: boolean;

}
//     difficulty, image y done. Mira services/trails.ts para ver los tipos.

//   - interface AppState: trails (lista de solo lectura) y search.
export interface AppState {
  trails: Readonly<Trail[]>;
  search: string;
}

// Hasta que lo hagas, trails.ts y stats.ts marcan error: es lo esperado.
