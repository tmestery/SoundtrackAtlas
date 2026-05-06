import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function linkClasses({ isActive }) {
  return [
    'rounded-xl px-3 py-2 text-sm font-semibold tracking-tight transition',
    isActive
      ? 'bg-white/95 text-[var(--color-brand-deep)] shadow-[0_12px_30px_-12px_rgb(134_239_172_/_45%)]'
      : 'text-emerald-100/90 hover:bg-white/15 hover:text-white',
  ].join(' ')
}

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth()

  return (
    <header className="relative z-20 sticky top-0 border-b border-white/10 bg-[var(--color-brand-deep)]/80 backdrop-blur-xl">
      <nav className="page-inner flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <NavLink to={isAuthenticated ? '/' : '/login'} className="group inline-flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-brand-leaf)] to-[var(--color-brand-mint)] text-[var(--color-brand-deep)] font-bold shadow-[0_10px_35px_-10px_rgb(134_239_172_/_50%)]">
            SA
          </span>
          <span className="text-lg font-bold tracking-tight text-white transition group-hover:text-[var(--color-brand-glow)]">
            Soundtrack Atlas
          </span>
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
              className="rounded-xl border border-red-400/40 bg-red-600/85 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-600 hover:brightness-105"
            >
              Log out
            </button>
          )}
        </div>
      </nav>
    </header>
  )
}
