const { v4: uuidv4 } = require('uuid');
const dao = require('../dao/movieDao');

exports.listMovies = async ({ page = 1, pageSize = 10 } = {}) => {
  const limit = pageSize;
  const offset = (page - 1) * pageSize;
  const [items, total] = await Promise.all([dao.list({ limit, offset }), dao.count()]);
  return { items, total, page, pageSize };
};

exports.getMovie = async (id) => dao.getById(id);

exports.createMovie = async (movieData) => {
  // id not required for MongoDB (auto-generated), but keep object as-is
  const movie = await dao.create(movieData);
  return movie;
};

exports.updateMovie = async (id, movieData) => {
  const updated = await dao.update(id, movieData);
  return updated;
};

exports.deleteMovie = async (id) => {
  const changes = await dao.remove(id);
  return changes;
};
