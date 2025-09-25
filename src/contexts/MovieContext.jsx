import React, { createContext, useContext, useState, useEffect } from "react";

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    // ✅ Load from localStorage on first render
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ Save to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // ✅ Check if a movie is in favorites using imdbID
  const isFavorite = (imdbID) => {
    return favorites.some((movie) => movie.imdbID === imdbID);
  };

  // ✅ Add movie to favorites (avoid duplicates)
  const addToFavorites = (movie) => {
    if (!isFavorite(movie.imdbID)) {
      setFavorites((prev) => [...prev, movie]);
    }
  };

  // ✅ Remove movie from favorites
  const removeFromFavorites = (imdbID) => {
    setFavorites((prev) => prev.filter((movie) => movie.imdbID !== imdbID));
  };

  return (
    <MovieContext.Provider
      value={{ favorites, isFavorite, addToFavorites, removeFromFavorites , setFavorites }}
    >
      {children}
    </MovieContext.Provider>
  );
};

// Custom hook
export const useMovieContext = () => useContext(MovieContext);
