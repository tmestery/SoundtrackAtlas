import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function linkClasses({ isActive }) {
  return `rounded px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-blue-100 text-blue-700' : 'text-slate-700 hover:bg-slate-100'
  }`
}

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth()

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-4">
        <NavLink to={isAuthenticated ? '/' : '/login'} className="text-lg font-semibold text-blue-700">
          Soundtrack Atlas
        </NavLink>
        <div className="flex flex-wrap items-center gap-2">
          {isAuthenticated && (
            <>
              <NavLink to="/" end className={linkClasses}>
                Home
              </NavLink>
              <NavLink to="/favorites" className={linkClasses}>
                Favorites
              </NavLink>
              <NavLink to="/profile" className={linkClasses}>
                Profile
              </NavLink>
              <NavLink to="/faq" className={linkClasses}>
                FAQ
              </NavLink>
              <NavLink to="/artists/sample" className={linkClasses}>
                Artist
              </NavLink>
            </>
          )}
          {!isAuthenticated && (
            <>
              <NavLink to="/login" className={linkClasses}>
                Login
              </NavLink>
              <NavLink to="/signup" className={linkClasses}>
                Sign Up
              </NavLink>
            </>
          )}
          {isAuthenticated && (
            <button
              type="button"
              onClick={logout}
              className="rounded px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              Log out
            </button>
          )}
        </div>
      </nav>
    </header>
  )
}
