import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import "../css/Home.css";
import { searchMovies, getPopularMovies } from "../services/api";

let debounceTimeout;

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load popular movies on first render
  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);

  // Live search with debounce
  useEffect(() => {
    clearTimeout(debounceTimeout);

    debounceTimeout = setTimeout(async () => {
      if (!searchQuery.trim()) {
        // If input is empty, show popular movies again
        setLoading(true);
        try {
          const popularMovies = await getPopularMovies();
          setMovies(popularMovies || []);
          setError(null);
        } catch (err) {
          console.error(err);
          setError("Failed to load movies...");
        } finally {
          setLoading(false);
        }
        return;
      }

      // Search movies
      setLoading(true);
      try {
        const results = await searchMovies(searchQuery);
        setMovies(results || []);
        setError(results?.length === 0 ? "No results found" : null);
      } catch (err) {
        console.error(err);
        setError("Failed to search...");
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }, 500); // wait 500ms after typing stops
  }, [searchQuery]);

  return (
    <div className="home">
      <div className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.imdbID} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
