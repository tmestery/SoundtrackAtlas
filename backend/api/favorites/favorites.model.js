const mongoose = require('mongoose')

const favoriteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    artistId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Artist',
      required: true,
      index: true,
    },
    dateAdded: {
      type: Date,
      default: Date.now,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
    trackTitle: {
      type: String,
      trim: true,
      maxlength: 200,
      default: '',
    },
    /** Denormalized copy of artist name at save time (optional; also from populate) */
    artistName: {
      type: String,
      trim: true,
      maxlength: 200,
      default: '',
    },
    genre: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    decade: {
      type: String,
      trim: true,
      maxlength: 40,
      default: '',
    },
  },
  { timestamps: true }
)

favoriteSchema.index({ userId: 1, artistId: 1 }, { unique: true })

module.exports = mongoose.model('Favorite', favoriteSchema)
