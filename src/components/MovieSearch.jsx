import React, { useState } from "react";
import { searchMovies } from "./api"; // make sure this path is correct

const MovieSearch = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // ✅ add loading state

  const handleSearch = async () => {
    if (!query.trim()) return; // ✅ prevent empty queries
    setLoading(true);
    try {
      const results = await searchMovies(query);
      if (results && results.length > 0) {
        setMovies(results);
        setError("");
      } else {
        setError("No movies found.");
        setMovies([]);
      }
    } catch (err) {
      setError("Something went wrong. Try again later.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🎬 Search Movies</h2>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter movie name..."
        style={{ padding: "8px", width: "300px" }}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()} // ✅ press Enter to search
      />
      <button
        onClick={handleSearch}
        style={{ marginLeft: "10px", padding: "8px" }}
      >
        Search
      </button>
      {loading && <p>Loading...</p>} {/* ✅ show loading */}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div style={{ marginTop: "20px" }}>
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "15px",
              gap: "10px",
            }}
          >
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"} // ✅ handle missing posters
              alt={movie.Title}
              width="80"
              height="120"
              style={{ objectFit: "cover", borderRadius: "6px" }}
            />
            <p>
              {movie.Title} <span>({movie.Year})</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieSearch;
