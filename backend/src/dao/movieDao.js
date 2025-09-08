const Movie = require('../models/movieModel');

exports.list = async ({ limit = 10, offset = 0 } = {}) => {
  const items = await Movie.find().skip(offset).limit(limit).lean();
  return items;
};

exports.count = async () => {
  return Movie.countDocuments();
};

exports.getById = async (id) => {
  return Movie.findById(id).lean();
};

exports.create = async (movie) => {
  const doc = await Movie.create(movie);
  return doc.toObject();
};

exports.update = async (id, movie) => {
  const updated = await Movie.findByIdAndUpdate(id, movie, { new: true }).lean();
  return updated;
};

exports.remove = async (id) => {
  const res = await Movie.findByIdAndDelete(id);
  return res ? 1 : 0;
};
