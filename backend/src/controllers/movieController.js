const service = require('../services/movieService');
const { movieSchema } = require('../validators/movieValidator');

exports.list = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page || '1', 10);
    const pageSize = parseInt(req.query.pageSize || '10', 10);
    const result = await service.listMovies({ page, pageSize });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const movie = await service.getMovie(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.json(movie);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { error, value } = movieSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const movie = await service.createMovie(value);
    res.status(201).json(movie);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { error, value } = movieSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const updated = await service.updateMovie(req.params.id, value);
    if (!updated) return res.status(404).json({ message: 'Movie not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const changes = await service.deleteMovie(req.params.id);
    if (!changes) return res.status(404).json({ message: 'Movie not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
