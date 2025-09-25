import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const { favorites, removeFromFavorites, setFavorites } = useMovieContext();

  const clearAllFavorites = () => {
    if (window.confirm("Are you sure you want to remove all favorites?")) {
      setFavorites([]);
      localStorage.removeItem("favorites");
    }
  };

  if (favorites && favorites.length > 0) {
    return (
      <div className="favorites">
        <h2>Your Favorites</h2>

        <button className="clear-all-btn" onClick={clearAllFavorites}>
          🗑 Clear All Favorites
        </button>

        <div className="movies-grid">
          {favorites.map((movie) => (
            <div key={movie.imdbID} className="favorite-item">
              <div className="movie-card-wrapper">
                <MovieCard movie={movie} />
                <button
                  className="delete-btn-overlay"
                  onClick={() => removeFromFavorites(movie.imdbID)}
                >
                  ❌
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2>No favorite movies yet</h2>
      <p>Start adding to your favorites and they will appear here...</p>
    </div>
  );
}

export default Favorites;
