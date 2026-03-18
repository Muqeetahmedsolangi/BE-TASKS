// controllers/movieController.js
const { Movie, User } = require('../models');

// Create movie - admin only
const createMovie = async (req, res) => {
  try {
    const {
      title,
      description,
      releaseDate,
      release_date: releaseDateFromSnakeCase,
      user_id: userIdFromSnakeCase,
      userId: userIdFromCamelCase,
    } = req.body;

    if (!title)
      return res.status(400).json({ message: 'Title is required' });

    const targetUserId = userIdFromSnakeCase || userIdFromCamelCase || req.user.id;
    const creator = await User.findOne({
      where: {
        id: targetUserId,
        isDeleted: false,
      },
    });

    if (!creator)
      return res.status(404).json({ message: 'user_id not found' });

    if (!creator.isActive)
      return res.status(400).json({ message: 'Selected user is inactive' });

    const movie = await Movie.create({
      title,
      description,
      releaseDate: releaseDate || releaseDateFromSnakeCase,
      userId: creator.id,
    });

    return res.status(201).json({ movie });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// Get all movies
const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.findAll({
      where: { isDeleted: false },
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    return res.json({ movies });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// Get movie by id
const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;

    const movie = await Movie.findOne({
      where: { id, isDeleted: false },
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    if (!movie)
      return res.status(404).json({ message: 'Movie not found' });

    return res.json({ movie });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

//update movie - admin only

const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, releaseDate } = req.body;
    const movie = await Movie.findOne({ where: { id, isDeleted: false } });
    if (!movie)      return res.status(404).json({ message: 'Movie not found' });
    if (title) movie.title = title;
    if (description) movie.description = description;
    if (releaseDate) movie.releaseDate = releaseDate;
    await movie.save();
    return res.json({ movie });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};



//delete movie - admin only
const deleteMovie = async(req,res)=>{
  try{
    const { id } = req.params;
    const movie = await Movie.findOne({ where: { id, isDeleted: false } });
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    movie.isDeleted = true;
    await movie.save();
    return res.json({ message: 'Movie deleted successfully' });
  }
  catch(err){
    return res.status(500).json({ message: err.message });
  }
}

module.exports = { createMovie, getAllMovies, getMovieById, updateMovie, deleteMovie };
