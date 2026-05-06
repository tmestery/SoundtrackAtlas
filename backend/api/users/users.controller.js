const bcrypt = require('bcryptjs')
const User = require('./users.model')
const Favorite = require('../favorites/favorites.model')

function isValidObjectId(value) {
  return /^[a-fA-F0-9]{24}$/.test(value)
}

function canAccessUser(reqUser, requestedUserId) {
  return reqUser.role === 'admin' || reqUser.id === requestedUserId
}

async function getUser(req, res, next) {
  try {
    const { id } = req.params
    if (!isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid user id' })
    }
    if (!canAccessUser(req.user, id)) {
      return res.status(403).json({ error: 'Access denied' })
    }

    const user = await User.findById(id).select('-passwordHash')
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    return res.json(user)
  } catch (error) {
    return next(error)
  }
}

async function updateUser(req, res, next) {
  try {
    const { id } = req.params
    if (!isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid user id' })
    }
    if (!canAccessUser(req.user, id)) {
      return res.status(403).json({ error: 'Access denied' })
    }

    const updates = {}
    const allowedFields = ['displayName', 'bio', 'avatarUrl', 'username']
    allowedFields.forEach((field) => {
      if (typeof req.body[field] === 'string') {
        updates[field] = req.body[field]
      }
    })

    if (req.user.role === 'admin' && typeof req.body.role === 'string') {
      updates.role = req.body.role
    }

    const updated = await User.findByIdAndUpdate(id, { $set: updates }, { new: true, runValidators: true })
      .select('-passwordHash')

    if (!updated) {
      return res.status(404).json({ error: 'User not found' })
    }
    return res.json(updated)
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'Email already exists' })
    }
    return next(error)
  }
}

async function changePassword(req, res, next) {
  try {
    const { id } = req.params
    const { currentPassword, newPassword } = req.body

    if (!isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid user id' })
    }
    if (!canAccessUser(req.user, id)) {
      return res.status(403).json({ error: 'Access denied' })
    }
    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({ error: 'New password must be at least 8 characters' })
    }

    const user = await User.findById(id)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    if (req.user.role !== 'admin') {
      if (!currentPassword) {
        return res.status(400).json({ error: 'Current password is required' })
      }
      const matches = await bcrypt.compare(currentPassword, user.passwordHash)
      if (!matches) {
        return res.status(401).json({ error: 'Current password is incorrect' })
      }
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10)
    await user.save()

    return res.json({ message: 'Password updated successfully' })
  } catch (error) {
    return next(error)
  }
}

async function deleteUser(req, res, next) {
  try {
    const { id } = req.params
    if (!isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid user id' })
    }
    if (!canAccessUser(req.user, id)) {
      return res.status(403).json({ error: 'Access denied' })
    }

    const deleted = await User.findByIdAndDelete(id)
    if (!deleted) {
      return res.status(404).json({ error: 'User not found' })
    }

    await Favorite.deleteMany({ userId: id })
    return res.status(204).send()
  } catch (error) {
    return next(error)
  }
}

module.exports = {
  getUser,
  updateUser,
  changePassword,
  deleteUser,
}
