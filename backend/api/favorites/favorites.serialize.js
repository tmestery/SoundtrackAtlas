/** Flatten populate + optional denormalized fields for clients */
function decorateFavorite(raw) {
  if (!raw) return raw
  const docOrObj = typeof raw.toObject === 'function' ? raw.toObject({ virtuals: true }) : { ...raw }
  const artist = docOrObj.artistId && typeof docOrObj.artistId === 'object' ? docOrObj.artistId : null

  return {
    ...docOrObj,
    artistId: artist?._id || docOrObj.artistId,
    artistName: docOrObj.artistName || artist?.name || '',
    genre: docOrObj.genre || artist?.genre || '',
    decade: docOrObj.decade || artist?.decade || '',
  }
}

module.exports = { decorateFavorite }
