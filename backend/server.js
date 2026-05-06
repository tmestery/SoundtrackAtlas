const express = require('express')
const cors = require('cors')
const { loadEnv } = require('./config/env')
const { connectDB } = require('./config/db')
const authRoutes = require('./api/auth/auth.routes')
const usersRoutes = require('./api/users/users.routes')
const favoritesRoutes = require('./api/favorites/favorites.routes')
const artistsRoutes = require('./api/artists/artists.routes')
const aiRoutes = require('./api/ai/ai.routes')

const env = loadEnv()
const app = express()

app.use(cors({ origin: env.CLIENT_ORIGIN }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/users', usersRoutes)
app.use('/api/favorites', favoritesRoutes)
app.use('/api/artists', artistsRoutes)
app.use('/api/ai', aiRoutes)

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

app.use((err, _req, res, _next) => {
  const statusCode = err.statusCode || 500
  const message = err.message || 'Internal server error'
  res.status(statusCode).json({ error: message })
})

async function startServer() {
  try {
    await connectDB(env.MONGO_URI)
    app.listen(env.PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Server running on http://localhost:${env.PORT}`)
    })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to start server:', error.message)
    process.exit(1)
  }
}

startServer()
