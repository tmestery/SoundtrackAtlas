const jwt = require('jsonwebtoken')
const { loadEnv } = require('../../config/env')

function authRequired(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null

  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }

  try {
    const { JWT_SECRET } = loadEnv()
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = {
      id: payload.id,
      role: payload.role || 'user',
      email: payload.email,
    }
    return next()
  } catch (_error) {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }
}

function adminOnly(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' })
  }
  return next()
}

module.exports = {
  authRequired,
  adminOnly,
}
