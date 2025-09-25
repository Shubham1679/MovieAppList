// src/services/api.js

export const getPopularMovies = async () => {
  try {
    const response = await fetch(`http://localhost:5000/movies?s=avengers`);
    const data = await response.json();
    return data.Search || [];
  } catch (err) {
    console.error("Error fetching popular movies:", err);
    return [];
  }
};

export const searchMovies = async (query) => {
  try {
    const response = await fetch(
      `http://localhost:5000/movies?s=${searchQuery}`
    );

    const data = await response.json();
    return data.Search || [];
  } catch (err) {
    console.error("Error searching movies:", err);
    return [];
  }
};

// // https://www.omdbapi.com/?i=tt3896198&apikey=6bedc43a

// // fetch("https://movie-quote-api.herokuapp.com/v1/quote/")
