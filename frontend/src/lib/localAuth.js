const USERS_KEY = 'soundtrackAtlasUsers'
const SESSION_KEY = 'soundtrackAtlasSession'

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (_error) {
    return []
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function signupLocal({ username, email, password }) {
  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error('An account with this email already exists.')
  }

  const newUser = {
    id: crypto.randomUUID(),
    username: username.trim(),
    email: normalizedEmail,
    password,
    role: 'user',
  }

  users.push(newUser)
  writeUsers(users)

  const session = {
    token: `local-${newUser.id}`,
    user: { id: newUser.id, username: newUser.username, email: newUser.email, role: newUser.role },
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return session
}

export function loginLocal({ email, password }) {
  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()
  const user = users.find((entry) => entry.email === normalizedEmail && entry.password === password)

  if (!user) {
    throw new Error('Invalid email or password.')
  }

  const session = {
    token: `local-${user.id}`,
    user: { id: user.id, username: user.username, email: user.email, role: user.role },
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return session
}
