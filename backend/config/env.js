const path = require('path')
const dotenv = require('dotenv')

dotenv.config({ path: path.resolve(process.cwd(), '.env') })

function loadEnv() {
  return {
    PORT: Number(process.env.PORT || 5000),
    MONGO_URI: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/soundtrack_atlas',
    JWT_SECRET: process.env.JWT_SECRET || 'dev-secret-change-me',
    CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    GROQ_API_KEY: process.env.GROQ_API_KEY || '',
    AI_MODEL: process.env.AI_MODEL || 'llama-3.1-8b-instant',
  }
}

module.exports = {
  loadEnv,
}
