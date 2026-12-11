// PASO 1: Tipos 
//  ¿Como va a ser mi libro?

export interface Book {
  readonly id: number;
  title: string;
  author: string;
  year: number;
  cover: string;
  favorite: boolean;
}

export interface AppState {
  books: readonly Book[];   //Lista sin filtrar de todos los libros
  search: string; //Esto será lo que el usuario a escrito en el buscador
}
