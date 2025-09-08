const Joi = require('joi');

const movieSchema = Joi.object({
  title: Joi.string().trim().min(1).required(),
  director: Joi.string().allow('', null),
  releaseYear: Joi.number().integer().min(1878).max(2100).allow(null),
  genre: Joi.string().allow('', null),
  rating: Joi.number().min(1).max(10).precision(1).allow(null)
});

module.exports = { movieSchema };
