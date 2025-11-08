import React, { useEffect, useState } from "react";

function FeaturedMovie({ movieId }) {
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        const loadmovie = async () => {
            try {
                const response = await fetch(
                    `https://api.themoviedb.org/3/movie/${movieId}?language=pt-BR&api_key=14510e4ed1ab929f53ba65555d612fdd`,
                );
                const data = await response.json();
                setMovie(data);
            } catch (error) {
                console.error("Erro 404");
            }
        };
        loadmovie();
    }, [movieId]);

    if (!movie) return null;

    return (
        <div
            className="text-white"
            style={{
                backgroundImage: `linear-gradient(to top, rgba(0,0,0,1) 10%, rgba(0,0,0,0.7) 30%, rgba(0,0,0,0) 80%),
      url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
                backgroundSize: "cover",
                backgroundPosition: "relative",
                minHeight: "80vh",
                position: "relative",
                backgroundColor: "rgba(0,0,0,0.5)",
            }}
        >
            <div
                className="container"
                style={{
                    background: "rgba(0,0,0,0.5)",
                    padding: "2rem",
                    position: "relative",
                    top: "20px",
                    borderRadius: "10px",
                }}
            >
                <div className="row">
                    <div
                        className="col-6"
                        style={{
                            marginRight: "30px",
                        }}
                    >
                        <h1>{movie.title}</h1>
                        <p>{movie.overview}</p>
                        <span>
                            <strong>Nota: </strong>
                            {movie.vote_average}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FeaturedMovie;
