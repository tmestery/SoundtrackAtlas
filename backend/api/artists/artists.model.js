const mongoose = require('mongoose')

const artistSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    genre: { type: String, trim: true, default: '' },
    decade: { type: String, trim: true, default: '' },
    biography: { type: String, trim: true, default: '' },
    imageUrl: { type: String, trim: true, default: '' },
    relatedArtists: [{ type: String, trim: true }],
  },
  { timestamps: true }
)

module.exports = mongoose.model('Artist', artistSchema)
