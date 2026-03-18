// routes/movieRoutes.js
const express = require('express');
const {
  createMovie,
  getAllMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
} = require('../controller/movie.controller');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Movies
 *   description: Movie management (created by Admin)
 */

/**
 * @swagger
 * /api/movies:
 *   get:
 *     summary: Get all movies (authenticated users)
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of movies
 *
 *   post:
 *     summary: Create a new movie (admin only)
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               releaseDate:
 *                 type: string
 *                 format: date
 *               user_id:
 *                 type: string
 *                 format: uuid
 *                 description: Optional. Defaults to the authenticated admin user.
 *     responses:
 *       201:
 *         description: Movie created successfully
 *       404:
 *         description: user_id not found
 *       403:
 *         description: Forbidden
 */

/**
 * @swagger
 * /api/movies/{id}:
 *   get:
 *     summary: Get movie by ID
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Movie UUID
 *     responses:
 *       200:
 *         description: Movie details
 *       404:
 *         description: Movie not found
 *
 *   put:
 *     summary: Update movie by ID (admin only)
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Movie UUID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               releaseDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Movie updated successfully
 *       404:
 *         description: Movie not found
 *       403:
 *         description: Forbidden
 *
 *   delete:
 *     summary: Delete movie by ID (admin only)
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Movie UUID
 *     responses:
 *       200:
 *         description: Movie deleted successfully
 *       404:
 *         description: Movie not found
 *       403:
 *         description: Forbidden
 */

router.get('/', authenticate, getAllMovies);
router.get('/:id', authenticate, getMovieById);
router.post('/', authenticate, authorize(['admin']), createMovie);
router.put('/:id', authenticate, authorize(['admin']), updateMovie);
router.delete('/:id', authenticate, authorize(['admin']), deleteMovie);

module.exports = router;
