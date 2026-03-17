// controllers/movieController.js
const { Movie } = require('../models');

// Create movie - admin only
const createMovie = async (req, res) => {
  try {
    const { title, description, releaseDate, durationMinutes } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });

    const movie = await Movie.create({
      title,
      description,
      releaseDate,
      durationMinutes,
      userId: req.user.id,
    });
    return res.status(201).json({ movie });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// Get all movies
const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.findAll({ where: { isDeleted: false } });
    return res.json({ movies });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// Get movie by id
const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findOne({ where: { id, isDeleted: false } });
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    return res.json({ movie });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = { createMovie, getAllMovies, getMovieById };