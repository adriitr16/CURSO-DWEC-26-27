//Listar o tener un listado de todas las peliculas.

import { useEffect, useState } from "react";
import type { Movie } from "../types/movie";
import { getMovies } from "../services/moviesApi";

function MovieList() {
  const [movies, setMovies] = useState<Movie[]>([]);

  // getMovies().then((data) => setMovies(data)); <== esto no.. jam├ís...

  // hooks cuando cargo mi componente :: useEffect

  useEffect(() => {
    // es lo que quiero hacer cuando se carga el componente seg├║n las dependencias
    // tengo 3 opciones
    //    1.- No poner dependencias (nada despues de la coma) <-- useEffect se ejecuta siempre que se carga el componente y con cualquier cambio en el estado
    //    2.- Poner array de dependencias vacio [] <-- useEffect se ejecuta solo una vez, al cargar el componente por primera vez
    //    3.- Poner array de dependencias con valores separados por comas [a, b, c] <-- useEffect se ejecuta al cargar el componente y cada vez que una de las variables de las dependencias cambie

    getMovies().then((data) => setMovies(data));
  }, []);

  return (
    <div>
      <p>{movies.length}</p>

      {movies.map((movie) => (
        <p>
          <h3> {movie.id} </h3>
          <h3> {movie.title} </h3>
        </p>
      ))}
    </div>
  );
}

export default MovieList;
