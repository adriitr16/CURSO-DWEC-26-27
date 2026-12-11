import { useEffect, useState } from "react";
import type { Movie } from "./types/movie";
import { getMovies } from "./services/moviesApi";
import { PacmanLoader } from "react-spinners";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";

function App() {
  // estados basicos
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // estado guarda el id que seleccione
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const data = await getMovies(controller.signal);
        setMovies(data);
      } catch (e) {
        if (controller.signal.aborted)
          return setError(e instanceof Error ? e.message : "Error desconocido");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    //antes de salir limpiamos la respuesta con abort
    return () => controller.abort();
  }, []);
  function handleDelete(id: number): void {
    setMovies((moviesPrev) => moviesPrev.filter((m) => m.id !== id));
  }
  return (
    <div>
      <main>
        <h1 className="text-7xl">Cartelera</h1>
        {loading && <PacmanLoader color="#f43f5e" />}
        {!loading &&
          !error &&
          (selectedId === null ? (
            <MovieList
              movies={movies}
              onSelect={setSelectedId}
              onDelete={handleDelete}
            />
          ) : (
            <MovieDetail id={selectedId} onClose={() => setSelectedId(null)} />
          ))}
      </main>
    </div>
  );
}

export default App;
