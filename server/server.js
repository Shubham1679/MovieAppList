import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors()); // allow requests from localhost

app.get("/movies", async (req, res) => {
  const search = req.query.s || "avengers";
  try {
    const response = await fetch(`https://www.omdbapi.com/?apikey=6bedc43a&s=${search}`);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch movies" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
