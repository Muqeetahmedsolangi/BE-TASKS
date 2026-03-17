// routes/movieRoutes.js
const express = require('express');
const { createMovie, getAllMovies, getMovieById } = require('../controller/movie.controller');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const router = express.Router();


/**
 * @swagger
 * tags:
 *   name: Movies
 *   description: Movie management
 */

/**
 * @swagger
 * /api/movies:
 *   get:
 *     summary: Get all movies
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of movies
 */

router.get('/', authenticate, getAllMovies);
router.get('/:id', authenticate, getMovieById);
router.post('/', authenticate, authorize(['admin']), createMovie);

module.exports = router;