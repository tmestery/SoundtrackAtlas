const express = require('express')
const { authRequired } = require('../auth/auth.middleware')
const { getUser, updateUser, changePassword, deleteUser } = require('./users.controller')

const router = express.Router()

router.use(authRequired)

router.get('/:id', getUser)
router.put('/:id', updateUser)
router.put('/:id/password', changePassword)
router.delete('/:id', deleteUser)

module.exports = router
