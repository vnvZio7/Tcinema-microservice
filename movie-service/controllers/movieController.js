const Movie = require("../models/movie.model");
const axios = require("axios");

// @desc    Get all Movie
// @route   Get /api/movies/now-playing
// @access  Public
const getNowPlayingMovies = async (req, res) => {
  try {
    const { data } = await axios.get(
      "https://api.themoviedb.org/3/movie/now_playing?language=vi",
      // "https://api.themoviedb.org/3/movie/1011477/videos",
      { headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` } }
    );
    const movies = data.results;
    // const trailer = movies.find(
    //   (v) => v.type === "Trailer" && v.site === "YouTube"
    // );
    // res.json({
    //   success: true,
    //   movies: `https://www.youtube.com/watch?v=${trailer.key}`,
    // });
    // const movie_id = 755898;
    // const [movieDetailsResponse, movieCreditsResponse, movieVideosResponse] =
    //   await Promise.all([
    //     axios.get(`https://api.themoviedb.org/3/movie/${movie_id}`, {
    //       headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
    //     }),
    //     axios.get(`https://api.themoviedb.org/3/movie/${movie_id}/credits`, {
    //       headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
    //     }),
    //     axios.get(`https://api.themoviedb.org/3/movie/${movie_id}/videos`, {
    //       headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
    //     }),
    //   ]);

    // const movieApiData = movieDetailsResponse.data;
    // const movieCreditsData = movieCreditsResponse.data;
    // const trailer = movieVideosResponse.data.results.find(
    //   (v) => v.type === "Trailer" && v.site === "YouTube"
    // );
    // const trailerUrl = `https://www.youtube.com/watch?v=${trailer.key}`;
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const searchMovies = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ success: false, message: "Missing query" });
    }

    // Tìm theo title hoặc genre (case insensitive)
    const movies = await Movie.find({
      $or: [
        { title: { $regex: query, $options: "i" } },
        { "genres.name": { $regex: query, $options: "i" } },
      ],
    });
    res.json({ success: true, data: movies });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getUrl = async (movie) => {
  const { data } = await axios.get(
    `https://api.themoviedb.org/3/movie/${movie.id}/videos`,
    { headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` } }
  );
  const trailers = data.results;
  const trailer = trailers.find(
    (v) => v.type === "Trailer" && v.site === "YouTube"
  );
  if (trailer) {
    return {
      image: movie.backdrop_path,
      trailer_url: `https://www.youtube.com/watch?v=${trailer.key}`,
    };
  }
};

const getTrailers = async (req, res) => {
  try {
    const { data } = await axios.get(
      "https://api.themoviedb.org/3/movie/now_playing",
      { headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` } }
    );
    const movies = data.results.slice(0, 10);
    const trailers = await Promise.all(movies.map((movie) => getUrl(movie)));
    res.json({ success: true, trailers: trailers.flat() });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getUpComingMovies = async (req, res) => {
  try {
    // 1. Lấy danh sách genres
    const { data: genreData } = await axios.get(
      "https://api.themoviedb.org/3/genre/movie/list?language=vi",
      {
        headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
      }
    );
    const genresMap = {};
    genreData.genres.forEach((g) => {
      genresMap[g.id] = g.name;
    });

    // 2. Lấy danh sách phim sắp chiếu
    const { data } = await axios.get(
      "https://api.themoviedb.org/3/movie/upcoming?language=vi&page=1",
      {
        headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
      }
    );

    // 3. Map genre_ids sang genres
    const movies = data.results.map((movie) => ({
      ...movie,
      genre_ids: movie.genre_ids.map((id) => ({
        name: genresMap[id] || "Unknown",
      })),
    }));
    res.json({ success: true, movies });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
const getMovieReleaseById = async (req, res) => {
  try {
    const { movie_id } = req.params;
    const { data } = await axios.get(
      `https://api.themoviedb.org/3/movie/${movie_id}?language=vi`,
      { headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` } }
    );
    const movie = data;
    res.json({ success: true, movie });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getMoviesByIds = async (req, res) => {
  const { ids } = req.body;
  const movies = await Movie.find({ _id: { $in: ids } }).lean();

  res.json({ success: true, movies });
};

const getMovieById = async (req, res) => {
  const { movie_id } = req.params;
  const movie = await Movie.findById(movie_id).lean();

  res.json({ success: true, movie });
};

const createMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json({ success: true, movie });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
module.exports = {
  getNowPlayingMovies,
  getMovieById,
  getMovies,
  getTrailers,
  getUpComingMovies,
  searchMovies,
  getMoviesByIds,
  getMovieReleaseById,
  createMovie,
};
