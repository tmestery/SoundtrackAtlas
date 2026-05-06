const express = require('express')
const { getArtist } = require('./artists.controller')

const router = express.Router()

router.get('/:id', getArtist)

module.exports = router
