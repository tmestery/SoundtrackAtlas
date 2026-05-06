const express = require('express')
const { authRequired } = require('../auth/auth.middleware')
const {
  listFavorites,
  createFavorite,
  updateFavorite,
  deleteFavorite,
} = require('./favorites.controller')

const router = express.Router()

router.use(authRequired)

router.get('/', listFavorites)
router.post('/', createFavorite)
router.put('/:id', updateFavorite)
router.delete('/:id', deleteFavorite)

module.exports = router
