import { Heart } from "lucide-react";

import type { Movies }
from "../interfaces/Movie";

import { useMovieContext }
from "../contexts/MovieContext";

const IMAGEN_URL =
    "https://image.tmdb.org/t/p/w500";

function MovieCard({
    movie
}: {
    movie: Movies;
}) {

    const {
        isFavorite,
        addToFavorites,
        removeFromFavorites
    } = useMovieContext();

    // VERIFICAR FAVORITO
    const favorite =
        isFavorite(movie.id);

    // CLICK CORAZÓN
    function onFavoriteClick(
        e: React.MouseEvent
    ) {

        e.preventDefault();

        if (favorite) {

            removeFromFavorites(movie.id);

        } else {

            addToFavorites(movie);

        }

    }

    return (

        <div
            className="bg-white rounded-2xl 
            shadow-md overflow-hidden 
            hover:scale-105 transition duration-300"
        >

            {/* IMAGEN */}
            <div className="relative">

                {/* BOTÓN FAVORITO */}
                <button
                    onClick={onFavoriteClick}
                    className="absolute top-2 right-2 
                    z-10 bg-black/50 p-2 rounded-full"
                >

                    <Heart
                        className={`w-6 h-6 ${
                            favorite
                                ? "fill-red-500 text-red-500"
                                : "text-white"
                        }`}
                    />

                </button>

                <img
                    src={`${IMAGEN_URL}${movie.poster_path}`}
                    alt={movie.title}
                />

            </div>

            {/* INFORMACIÓN */}
            <div className="p-3">

                <h2
                    className="font-bold text-lg"
                >
                    {movie.title}
                </h2>

                <p className="text-gray-500">

                    {
                        movie.release_date
                        ?.split("-")[0]
                    }

                </p>

            </div>

        </div>

    );
}

export default MovieCard;