const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  director: { type: String, default: null },
  releaseYear: { type: Number, default: null },
  genre: { type: String, default: null },
  rating: { type: Number, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Movie', MovieSchema);
