import { NavLink } from 'react-router-dom'

function linkClasses({ isActive }) {
  return `rounded px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-blue-100 text-blue-700' : 'text-slate-700 hover:bg-slate-100'
  }`
}

export default function Navbar() {
  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="text-lg font-semibold text-blue-700">
          Soundtrack Atlas
        </NavLink>
        <div className="flex items-center gap-2">
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>
          <NavLink to="/login" className={linkClasses}>
            Login
          </NavLink>
          <NavLink to="/signup" className={linkClasses}>
            Sign Up
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
