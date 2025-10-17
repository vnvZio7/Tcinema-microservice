const axios = require("axios");
const { convertMinuteToTime, convertTimeToMinute } = require("../convert");
const Showtime = require("../models/showtime.model");
const { Op } = require("sequelize");
// @desc    Get all Showtime
// @route   Get /api/showtimes/
// @access  Public
const getShowtimes = async (req, res) => {
  try {
    // const showtimes = await Showtime.findAll();
    const shows = await Showtime.findAll({
      // where: {
      //   show_date: { [Op.gte]: new Date() },
      // },
      // order: [["show_date", "ASC"]],
    });

    // 2. Lấy danh sách movie_id từ shows
    const movieIds = [...new Set(shows.map((s) => s.movie_id.toString()))];

    // 3. Lấy thông tin movie từ MongoDB
    const response = await axios.post(
      "http://api-gateway:8080/api/movies/by-ids",
      {
        ids: movieIds,
      }
    );
    const { movies } = response.data;
    res.json({ success: true, shows: movies });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
const getGenres = async (req, res) => {
  try {
    // const showtimes = await Showtime.findAll();
    const shows = await Showtime.findAll({
      // where: {
      //   show_date: { [Op.gte]: new Date() },
      // },
      // order: [["show_date", "ASC"]],
    });

    // 2. Lấy danh sách movie_id từ shows
    const movieIds = [...new Set(shows.map((s) => s.movie_id.toString()))];

    // 3. Lấy thông tin movie từ MongoDB
    const response = await axios.post(
      "http://api-gateway:8080/api/movies/by-ids",
      {
        ids: movieIds,
      }
    );
    const { movies } = response.data;
    const genres = [];
    movies.map((item) => item.genres.map((i) => genres.push(i)));
    res.json({
      success: true,
      genres: [...new Map(genres.map((g) => [g.id, g])).values()],
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get showtime by ID
// @route   Get /api/showtimes/:id
// @access  Public
const getShowtimeById = async (req, res) => {
  try {
    const { movie_id } = req.params;

    const shows = await Showtime.findAll({
      where: {
        movie_id: movie_id, // hoặc String(movie_id) nếu kiểu string
        // show_date: { [Op.gte]: new Date() },
      },
      // order: [["show_date", "ASC"]],
    });
    const roomIds = [...new Set(shows.map((s) => s.room_id))];

    const {
      data: { rooms },
    } = await axios.post("http://api-gateway:8080/api/rooms/by-ids", {
      ids: roomIds,
    });

    const {
      data: { movie },
    } = await axios.get(`http://api-gateway:8080/api/movies/${movie_id}`);

    const dateTime = {};
    shows.forEach((show) => {
      const room = rooms.find((r) => r.id === show.room_id);
      const date = show.show_date;
      if (!dateTime[date]) {
        dateTime[date] = [];
      }
      dateTime[date].push({ room });
    });

    res.json({ success: true, movie, rooms, shows });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getShowtimeByIdAndDate = async (req, res) => {
  try {
    const { movie_id, date } = req.params;

    const shows = await Showtime.findAll({
      where: {
        movie_id: movie_id,
        show_date: date.toString(), // hoặc String(movie_id) nếu kiểu string
        // show_date: { [Op.gte]: new Date() },
      },
      // order: [["show_date", "ASC"]],
    });
    const roomIds = [...new Set(shows.map((s) => s.room_id))];

    // 3. Lấy thông tin room (từ bảng Room — Sequelize hoặc Mongo)
    const {
      data: { rooms },
    } = await axios.post("http://api-gateway:8080/api/rooms/by-ids", {
      ids: roomIds,
    });

    const cinemaIds = [...new Set(rooms.map((s) => s.cinema_id))];
    const {
      data: { cinemas },
    } = await axios.get("http://api-gateway:8080/api/cinemas/");

    const cinemasdata = cinemas.filter((c) => cinemaIds.includes(c.id));

    res.json({ success: true, shows, rooms, cinemasdata });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
// // @desc    Create showtime
// // @route   POST /api/showtimes/
// // @access  Public
const createShowtime = async (req, res) => {
  try {
    const { movie_id, showsInput, showPrice } = req.body;
    // let movie = await Movie.findById(movie_id);
    const {
      data: { movie },
    } = await axios.get(`http://api-gateway:8080/api/movies/${movie_id}`);
    let runtime = 0;
    if (!movie) {
      const [movieDetailsResponse, movieCreditsResponse, movieVideosResponse] =
        await Promise.all([
          axios.get(
            `https://api.themoviedb.org/3/movie/${movie_id}?language=vi`,
            {
              headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
            }
          ),
          axios.get(
            `https://api.themoviedb.org/3/movie/${movie_id}/credits?language=vi`,
            {
              headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
            }
          ),
          axios.get(`https://api.themoviedb.org/3/movie/${movie_id}/videos`, {
            headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
          }),
        ]);

      const movieApiData = movieDetailsResponse.data;
      const movieCreditsData = movieCreditsResponse.data;
      const casts = movieCreditsData.cast.map(({ id, name, profile_path }) => ({
        id,
        name,
        profile_path,
      }));
      const trailer = movieVideosResponse.data.results.find(
        (v) => v.type === "Trailer" && v.site === "YouTube"
      );
      const trailerUrl = `https://www.youtube.com/watch?v=${trailer.key}`;
      const movieDetails = {
        _id: movie_id,
        genres: movieApiData.genres,
        casts: casts,
        title: movieApiData.title,
        overview: movieApiData.overview,
        adult: movieApiData.adult,
        language: movieApiData.original_language,
        release_date: movieApiData.release_date,
        backdrop_path: movieApiData.backdrop_path,
        poster_path: movieApiData.poster_path,
        trailer_url: trailerUrl,
        vote_average: movieApiData.vote_average,
        vote_count: movieApiData.vote_count,
        runtime: movieApiData.runtime,
      };
      runtime = movieApiData.runtime;
      // Add movie to the database
      // movie = await Movie.create(movieDetails);
      await axios.post(
        "http://api-gateway:8080/api/movies-admin/",
        movieDetails,
        {
          headers: {
            Authorization: req.headers.authorization, // gửi lại token FE đã gửi
          },
        }
      );
    } else {
      runtime = movie.runtime;
    }
    const showToCreate = [];
    showsInput.forEach((shows) => {
      let room_id = shows.room_id;
      shows.show.forEach((data) => {
        const showDate = data.date;
        data.time.forEach((time) => {
          // const dateTimeString = `${showDate}T${time}`;
          showToCreate.push({
            movie_id: movie_id,
            room_id: room_id,
            show_date: showDate,
            start_time: time,
            end_time: convertMinuteToTime(convertTimeToMinute(time) + runtime),
            price: showPrice,
          });
        });
      });
    });
    // showsInput.forEach((show) => {
    //   const showDate = show.date;
    //   show.time.forEach((time) => {
    //     // const dateTimeString = `${showDate}T${time}`;
    //     showToCreate.push({
    //       movie_id: movie_id,
    //       room_id: room_id,
    //       show_date: showDate,
    //       start_time: time,
    //       end_time: convertMinuteToTime(convertTimeToMinute(time) + runtime),
    //       price: showPrice,
    //     });
    //   });
    // });
    if (showToCreate.length > 0) {
      await Showtime.bulkCreate(showToCreate);
    }
    // const showtime = await Showtime.create({
    //   movie_id,
    //   room_id,
    //   show_date,
    //   start_time,
    //   end_time,
    //   price,
    // });
    res
      .status(201)
      .json({ message: "Showtime created successfully!", success: true });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
// // const createShowtime = async (req, res) => {
// //   try {
// //     const { movie_id, showsInput, showPrice } = req.body;
// //     const showToCreate = [];
// //     showsInput.forEach((shows) => {
// //       let room_id = shows.room_id;
// //       shows.show.forEach((data) => {
// //         const showDate = data.date;
// //         data.time.forEach((time) => {
// //           // const dateTimeString = `${showDate}T${time}`;
// //           showToCreate.push({
// //             movie_id: movie_id,
// //             room_id: room_id,
// //             show_date: showDate,
// //             start_time: time,
// //             // end_time: convertMinuteToTime(convertTimeToMinute(time) + runtime),
// //             price: showPrice,
// //           });
// //         });
// //       });
// //     });
// //     res.status(201).json({
// //       message: "Showtime created successfully!",
// //       success: true,
// //     });
// //   } catch (error) {
// //     res.status(500).json({ message: "Server error", error: error.message });
// //   }
// // };
// // @desc    Update showtime by ID
// // @route   PUT /api/showtimes/:id
// // @access  Public
// const updateShowtime = async (req, res) => {
//   try {
//     const showtime = await Showtime.findAll({
//       where: { movie_id: req.params.id },
//     });

//     res.json({ showtime });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// // @desc    Delete showtime by ID
// // @route   DELETE /api/showtimes/:id
// // @access  Public
// const deleteShowtime = async (req, res) => {
//   try {
//     const showtime = await Showtime.findByPk(req.params.id);
//     if (!showtime)
//       return res.status(404).json({ message: "Showtime not found" });
//     await showtime.destroy();
//     res.json({ message: "Showtime deleted successfully!" });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };ậ
const getShowtimesByIds = async (req, res) => {
  try {
    const { ids } = req.body; // nhn mảng showtimeIds
    const showtimes = await Showtime.findAll({
      where: { id: ids },
      // attributes: ["id", "show_date", "movie_id", "start_time"],
      raw: true,
    });
    res.json({ success: true, showtimes });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getAllShowtimes = async (req, res) => {
  try {
    const showtimes = await Showtime.findAll();

    res.json({ success: true, showtimes });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
module.exports = {
  getShowtimes,
  getShowtimeById,
  // updateShowtime,
  createShowtime,
  // deleteShowtime,
  getShowtimeByIdAndDate,
  getGenres,
  getShowtimesByIds,
  getAllShowtimes,
};
