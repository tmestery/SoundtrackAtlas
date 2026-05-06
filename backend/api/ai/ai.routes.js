const express = require('express')
const { authRequired } = require('../auth/auth.middleware')
const { generateProfileInsights } = require('./ai.controller')

const router = express.Router()

router.use(authRequired)
router.post('/profile-insights', generateProfileInsights)

module.exports = router
