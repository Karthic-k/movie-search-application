import { useState } from "react";
import axios from "axios";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // 🎬 Fetch movie details
  const handleMovieClick = async (id) => {
    try {
      const res = await axios.get(
        `http://localhost:8080/movies/${id}`
      );
      setSelectedMovie(res.data);
    } catch (error) {
      console.error("Error fetching details:", error);
    }
  };

  // 🔍 Search movies
  const searchMovies = async () => {
    if (!query) return;

    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:8080/movies?name=${query}`
      );
      setMovies(res.data.Search || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
      setMovies([]);
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        color: "white",
        background: "linear-gradient(to right, #d9dde4, #8bc8d4)"
      }}
    >
      <h1 style={{ textAlign: "center", color: "black" }}>
        🎬 Movie Search App
      </h1>

      {/* 🔍 Search Bar */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          margin: "20px auto",
          maxWidth: "600px"
        }}
      >
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            outline: "none"
          }}
        />

        <button
          onClick={searchMovies}
          style={{
            padding: "12px 20px",
            borderRadius: "8px",
            border: "none",
            background: "#ff4c4c",
            color: "white",
            cursor: "pointer"
          }}
        >
          Search
        </button>
      </div>

      {/* ⏳ Loading */}
      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}

      {/* ❌ No Results */}
      {!loading && movies.length === 0 && (
        <p style={{ textAlign: "center", color: "black" }}>
          No movies found
        </p>
      )}

      {/* 🎬 Movie Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px"
        }}
      >
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            onClick={() => handleMovieClick(movie.imdbID)}
            style={{
              background: "#141313",
              padding: "10px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
              transition: "transform 0.2s",
              cursor: "pointer"
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <img
              src={movie.Poster}
              alt={movie.Title}
              style={{
                width: "100%",
                height: "300px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
              onError={(e) => {
                e.target.src = "image.png"; // put in public folder
              }}
            />

            <h3 style={{ fontSize: "16px", margin: "10px 0 5px" }}>
              {movie.Title}
            </h3>

            <p style={{ color: "#aaa" }}>{movie.Year}</p>
          </div>
        ))}
      </div>

      {/* 🎬 Modal */}
      {selectedMovie && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(13, 12, 12, 0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000
          }}
          onClick={() => setSelectedMovie(null)}
        >
          <div
            style={{
              background: "#1e1e1e",
              padding: "20px",
              borderRadius: "12px",
              width: "400px",
              color: "white"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{color:"white"}}>{selectedMovie.Title}</h2>

            <img
              src={selectedMovie.Poster}
              style={{ width: "50%", borderRadius: "10px" }}
              onError={(e) => (e.target.src = "image.png")}
            />

            <p><b>⭐ Rating:</b> {selectedMovie.imdbRating}</p>
            <p><b>🎭 Actors:</b> {selectedMovie.Actors}</p>
            <p><b>📖 Plot:</b> {selectedMovie.Plot}</p>

            <button
              onClick={() => setSelectedMovie(null)}
              style={{
                marginTop: "10px",
                padding: "10px",
                background: "#ff4c4c",
                border: "none",
                borderRadius: "8px",
                color: "white",
                cursor: "pointer"
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;