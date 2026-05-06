const User = require('../users/users.model')
const Favorite = require('../favorites/favorites.model')
const { loadEnv } = require('../../config/env')

const GROQ_FALLBACK_MODELS = ['llama-3.1-8b-instant', 'llama-3.3-70b-versatile', 'mixtral-8x7b-32768']

function topCounts(items, limit = 4) {
  const counts = items.reduce((acc, value) => {
    const key = value || 'Unknown'
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name, count]) => ({ name, count }))
}

function buildPrompt({ user, favorites, goal }) {
  const genres = topCounts(favorites.map((f) => f.genre))
  const decades = topCounts(favorites.map((f) => f.decade))
  const tracks = favorites
    .map((f) => ({ artistName: f.artistName || 'Unknown Artist', trackTitle: f.trackTitle || 'Untitled pick' }))
    .slice(0, 20)

  return `
You are a music coach for "The Soundtrack Atlas" app.
Return ONLY minified JSON with this exact shape:
{
  "personaSummary": "string, 1-2 sentences",
  "patterns": ["string", "string", "string"],
  "nextRecommendations": [
    { "artist": "string", "track": "string", "why": "string" },
    { "artist": "string", "track": "string", "why": "string" },
    { "artist": "string", "track": "string", "why": "string" }
  ],
  "weeklyChallenge": "string, one short challenge"
}

Use this listener profile:
- displayName: ${user.displayName || user.username || user.email}
- bio: ${user.bio || 'No bio'}
- favorite count: ${favorites.length}
- top genres: ${JSON.stringify(genres)}
- top decades: ${JSON.stringify(decades)}
- sample picks: ${JSON.stringify(tracks)}
- user goal: ${goal || 'No specific goal given'}

Rules:
- Recommendations should fit their taste while adding variety.
- Avoid explicit content warnings unless clearly needed.
- Keep reasons concise and specific.
- Never include markdown, just JSON.
`.trim()
}

function extractJson(text) {
  const trimmed = text.trim()
  if (trimmed.startsWith('{') && trimmed.endsWith('}')) return trimmed
  const first = trimmed.indexOf('{')
  const last = trimmed.lastIndexOf('}')
  if (first >= 0 && last > first) return trimmed.slice(first, last + 1)
  return null
}

function parseHeaderRetryAfterSeconds(value) {
  if (!value) return null
  const parsed = Number(value)
  if (Number.isFinite(parsed) && parsed >= 0) return parsed
  return null
}

async function callGroq(prompt, groqApiKey, preferredModel) {
  const candidateModels = [preferredModel, ...GROQ_FALLBACK_MODELS.filter((m) => m !== preferredModel)]
  let lastFailure = null

  for (const modelName of candidateModels) {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${groqApiKey}`,
      },
      body: JSON.stringify({
        model: modelName,
        temperature: 0.8,
        messages: [
          { role: 'system', content: 'You are a music recommendation and taste analysis assistant.' },
          { role: 'user', content: prompt },
        ],
      }),
    })

    if (response.ok) {
      const data = await response.json()
      const text = data?.choices?.[0]?.message?.content
      if (!text) {
        return { ok: false, status: 502, provider: 'groq', model: modelName, error: 'Groq returned an empty response' }
      }
      return { ok: true, text, provider: 'groq', model: modelName }
    }

    const details = await response.text()
    lastFailure = `model ${modelName}: ${details}`

    if (response.status === 429) {
      return {
        ok: false,
        status: 429,
        provider: 'groq',
        model: modelName,
        retryAfterSeconds: parseHeaderRetryAfterSeconds(response.headers.get('retry-after')),
        error: 'Groq rate limit / quota exceeded.',
        details,
      }
    }

    if (response.status === 404 || response.status === 400) {
      continue
    }

    return {
      ok: false,
      status: 502,
      provider: 'groq',
      model: modelName,
      error: `Groq request failed: ${lastFailure}`,
    }
  }

  return {
    ok: false,
    status: 502,
    provider: 'groq',
    model: preferredModel,
    error: `Groq request failed for all models. Last error: ${lastFailure || 'unknown failure'}`,
  }
}

async function generateProfileInsights(req, res, next) {
  try {
    const { GROQ_API_KEY, AI_MODEL } = loadEnv()

    const user = await User.findById(req.user.id).select('username email displayName bio').lean()
    if (!user) return res.status(404).json({ error: 'User not found' })

    const favorites = await Favorite.find({ userId: req.user.id })
      .select('artistName trackTitle genre decade notes')
      .sort({ createdAt: -1 })
      .lean()

    if (!favorites.length) {
      return res.status(400).json({ error: 'Add at least one favorite before generating AI insights' })
    }

    const goal = typeof req.body?.goal === 'string' ? req.body.goal.trim().slice(0, 280) : ''
    const prompt = buildPrompt({ user, favorites, goal })
    if (!GROQ_API_KEY) {
      return res.status(400).json({ error: 'GROQ_API_KEY is not configured on the server' })
    }
    const result = await callGroq(prompt, GROQ_API_KEY, AI_MODEL || 'llama-3.1-8b-instant')

    if (!result.ok) {
      if (result.status === 429) {
        return res.status(429).json({
          error: `${result.error}${result.retryAfterSeconds ? ` Retry in ~${result.retryAfterSeconds}s.` : ''}`,
          retryAfterSeconds: result.retryAfterSeconds || null,
          details: result.details || null,
          provider: result.provider,
          model: result.model,
        })
      }
      return res.status(result.status || 502).json({
        error: result.error || 'AI request failed',
        provider: result.provider,
        model: result.model,
      })
    }

    const jsonText = extractJson(result.text)
    if (!jsonText) return res.status(502).json({ error: 'AI provider returned invalid JSON format' })

    let parsed
    try {
      parsed = JSON.parse(jsonText)
    } catch (_error) {
      return res.status(502).json({ error: 'AI provider JSON parsing failed' })
    }

    return res.json({
      createdAt: new Date().toISOString(),
      goal,
      provider: result.provider,
      model: result.model,
      insights: parsed,
    })
  } catch (error) {
    return next(error)
  }
}

module.exports = {
  generateProfileInsights,
}
