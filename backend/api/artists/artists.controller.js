const Artist = require('./artists.model')

async function getArtist(req, res, next) {
  try {
    const artist = await Artist.findById(req.params.id).lean()
    if (!artist) {
      return res.status(404).json({ error: 'Artist not found' })
    }
    return res.json(artist)
  } catch (error) {
    return next(error)
  }
}

module.exports = { getArtist }
