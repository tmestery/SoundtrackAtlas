import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col text-white">
      <div className="pointer-events-none absolute inset-0 opacity-35">
        <div className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-[var(--color-brand-mint)] blur-[140px]" />
        <div className="absolute top-40 -right-24 h-[22rem] w-[22rem] rounded-full bg-[var(--color-brand-leaf)] blur-[120px]" />
      </div>
      <Navbar />
      <main className="relative z-[1] page-inner flex-1 px-4 py-10 sm:px-6 lg:py-14">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
