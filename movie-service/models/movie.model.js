const mongoose = require("mongoose");
const Movie = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    genres: { type: Array, required: true },
    casts: { type: Array, required: true },
    title: { type: String },
    overview: { type: String },
    adult: { type: Boolean },
    language: { type: String },
    release_date: { type: String },
    backdrop_path: { type: String },
    poster_path: { type: String },
    trailer_url: { type: String },
    vote_average: { type: Number },
    vote_count: { type: Number },
    runtime: { type: Number },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", Movie);
