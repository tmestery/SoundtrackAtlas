const Favorite = require('./favorites.model')

function isValidObjectId(value) {
  return /^[a-fA-F0-9]{24}$/.test(value)
}

async function listFavorites(req, res, next) {
  try {
    const favorites = await Favorite.find({ userId: req.user.id }).sort({ createdAt: -1 })
    res.json(favorites)
  } catch (error) {
    next(error)
  }
}

async function createFavorite(req, res, next) {
  try {
    const { artistId, notes } = req.body
    if (!artistId || !isValidObjectId(artistId)) {
      return res.status(400).json({ error: 'A valid artistId is required' })
    }

    const favorite = await Favorite.create({
      userId: req.user.id,
      artistId,
      notes: notes || '',
    })

    return res.status(201).json(favorite)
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
    if (typeof req.body.notes === 'string') {
      updates.notes = req.body.notes
    }

    const updated = await Favorite.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { $set: updates },
      { new: true, runValidators: true }
    )

    if (!updated) {
      return res.status(404).json({ error: 'Favorite not found' })
    }

    return res.json(updated)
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
