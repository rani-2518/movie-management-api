const express = require('express');
const router = express.Router();
const controller = require('../controllers/movieController');

/**
 * @openapi
 * components:
 *   schemas:
 *     Movie:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         title:
 *           type: string
 *         director:
 *           type: string
 *         releaseYear:
 *           type: integer
 *         genre:
 *           type: string
 *         rating:
 *           type: number
 */

/**
 * @openapi
 * /movies:
 *   get:
 *     summary: List movies with optional pagination
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: pageSize
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: array of movies
 */
router.get('/', controller.list);

/**
 * @openapi
 * /movies/{id}:
 *   get:
 *     summary: Get movie by ID
 */
router.get('/:id', controller.getById);

/**
 * @openapi
 * /movies:
 *   post:
 *     summary: Create a movie
 */
router.post('/', controller.create);

/**
 * @openapi
 * /movies/{id}:
 *   put:
 *     summary: Update a movie
 */
router.put('/:id', controller.update);

/**
 * @openapi
 * /movies/{id}:
 *   delete:
 *     summary: Delete a movie
 */
router.delete('/:id', controller.remove);

module.exports = router;
