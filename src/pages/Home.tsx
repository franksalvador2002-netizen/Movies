import { useEffect, useState } from "react";
import {
    getMovies,
    searchMovies
} from "../services/api";
import type { Movies }
from "../interfaces/Movie";
import MovieCard
from "../Components/MovieCard";
function Home() {
    // PELÍCULAS
    const [movies, setMovies] =
        useState<Movies[]>([]);
    // TEXTO BUSCADOR
    const [searchQuery, setSearchQuery] =
        useState("");
    // RESULTADOS
    const [filteredMovies, setFilteredMovies] =
        useState<Movies[]>([]);
    // CARGAR PELÍCULAS
    useEffect(() => {
        const loadMovies = async () => {
            try {
                const peliculas =
                    await getMovies();
                setMovies(
                    peliculas.results
                );
                // MOSTRAR TODAS
                setFilteredMovies(
                    peliculas.results
                );
            } catch (error) {
                console.log(error);
            }
        };
        loadMovies();
    }, []);
    // BUSCAR
    const handleSearch = async () => {
        // SI ESTÁ VACÍO
        if (!searchQuery.trim()) {
            setFilteredMovies(movies);
            return;
        }
        try {
            const results =
                await searchMovies(
                    searchQuery
                );
            setFilteredMovies(results);
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <div className="p-5">
            {/* BUSCADOR */}
            <div
                className="flex gap-3 mb-6"
            >
                <input
                    type="text"
                    placeholder="Buscar película..."
                    value={searchQuery}
                    onChange={(e) => {

    const value = e.target.value;

    setSearchQuery(value);

    // SI EL INPUT ESTÁ VACÍO
    if (value.trim() === "") {

        setFilteredMovies(movies);

    }

}}
                    className="border p-2 
                    rounded-lg w-full"
                />
                <button
                    onClick={handleSearch}
                    className="bg-blue-600 
                    text-white px-5 py-2 
                    rounded-lg hover:bg-blue-700"
                >
                    Buscar
                </button>
            </div>
            {/* SIN RESULTADOS */}
            {filteredMovies.length === 0 ? (
                <p
                    className="text-center 
                    text-gray-500 text-xl"
                >
                    No se encontraron películas
                </p>
            ) : (
                // GRID
                <div
                    className="grid grid-cols-2 
                    sm:grid-cols-3 md:grid-cols-4 
                    lg:grid-cols-5 gap-5"
                >
                    {filteredMovies.map(
                        (movie: Movies) => (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                            />
                        )
                    )}
                </div>
            )}
        </div>
    );
}
export default Home;