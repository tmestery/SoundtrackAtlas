const Favorite = require('./favorites.model')
const Artist = require('../artists/artists.model')
const { decorateFavorite } = require('./favorites.serialize')

function isValidObjectId(value) {
  return /^[a-fA-F0-9]{24}$/.test(value)
}

function stringField(value, maxLen) {
  if (value == null) return undefined
  const s = String(value).trim()
  if (!s) return ''
  return s.length > maxLen ? s.slice(0, maxLen) : s
}

function optionalStringFieldPresent(body, key) {
  return Object.prototype.hasOwnProperty.call(body, key) && typeof body[key] === 'string'
}

async function listFavorites(req, res, next) {
  try {
    const favorites = await Favorite.find({ userId: req.user.id })
      .populate('artistId', 'name genre decade imageUrl')
      .sort({ createdAt: -1 })
      .lean()
    res.json(favorites.map(decorateFavorite))
  } catch (error) {
    next(error)
  }
}

async function createFavorite(req, res, next) {
  try {
    const { artistId, notes, trackTitle, artistName, genre, decade } = req.body
    if (!artistId || !isValidObjectId(artistId)) {
      return res.status(400).json({ error: 'A valid artistId is required' })
    }

    const artist = await Artist.findById(artistId).lean()
    if (!artist) {
      return res.status(400).json({ error: 'Artist does not exist' })
    }

    const favorite = await Favorite.create({
      userId: req.user.id,
      artistId,
      notes: stringField(notes, 300) ?? '',
      trackTitle: stringField(trackTitle, 200) ?? '',
      artistName: stringField(artistName, 200) ?? artist.name ?? '',
      genre: stringField(genre, 120) ?? artist.genre ?? '',
      decade: stringField(decade, 40) ?? artist.decade ?? '',
    })

    const populated = await Favorite.findById(favorite._id).populate('artistId', 'name genre decade imageUrl')
    return res.status(201).json(decorateFavorite(populated))
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'Artist is already in favorites' })
    }
    return next(error)
  }
}

async function updateFavorite(req, res, next) {
  try {
    const { id } = req.params
    if (!isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid favorite id' })
    }

    const updates = {}
    if (optionalStringFieldPresent(req.body, 'notes')) {
      updates.notes = stringField(req.body.notes, 300) ?? ''
    }
    if (optionalStringFieldPresent(req.body, 'trackTitle')) {
      updates.trackTitle = stringField(req.body.trackTitle, 200) ?? ''
    }
    if (optionalStringFieldPresent(req.body, 'artistName')) {
      updates.artistName = stringField(req.body.artistName, 200) ?? ''
    }
    if (optionalStringFieldPresent(req.body, 'genre')) {
      updates.genre = stringField(req.body.genre, 120) ?? ''
    }
    if (optionalStringFieldPresent(req.body, 'decade')) {
      updates.decade = stringField(req.body.decade, 40) ?? ''
    }

    const updated = await Favorite.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { $set: updates },
      { new: true, runValidators: true }
    )

    if (!updated) {
      return res.status(404).json({ error: 'Favorite not found' })
    }

    const populated = await Favorite.findById(updated._id).populate('artistId', 'name genre decade imageUrl')
    return res.json(decorateFavorite(populated))
  } catch (error) {
    return next(error)
  }
}

async function deleteFavorite(req, res, next) {
  try {
    const { id } = req.params
    if (!isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid favorite id' })
    }

    const removed = await Favorite.findOneAndDelete({ _id: id, userId: req.user.id })
    if (!removed) {
      return res.status(404).json({ error: 'Favorite not found' })
    }

    return res.status(204).send()
  } catch (error) {
    return next(error)
  }
}

module.exports = {
  listFavorites,
  createFavorite,
  updateFavorite,
  deleteFavorite,
}
