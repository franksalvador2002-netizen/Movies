import MovieCard from "../Components/MovieCard";

import { useMovieContext }
from "../contexts/MovieContext";

function Favorites() {

    // OBTENER FAVORITOS DEL CONTEXT
    const { favorites } = useMovieContext();

    return (

        <div className="p-5">

            <h1
                className="text-3xl font-bold mb-5"
            >
                Películas Favoritas
            </h1>

            {/* SI NO HAY FAVORITOS */}
            {favorites.length === 0 ? (

                <p className="text-gray-500">
                    No hay favoritos todavía
                </p>

            ) : (

                // GRID PELÍCULAS
                <div
                    className="grid grid-cols-2 sm:grid-cols-3 
                    md:grid-cols-4 lg:grid-cols-5 gap-5"
                >

                    {favorites.map((movie) => (

                        <MovieCard
                            key={movie.id}
                            movie={movie}
                        />

                    ))}

                </div>

            )}

        </div>

    );
}

export default Favorites;
