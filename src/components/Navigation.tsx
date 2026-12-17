import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoriteCount: number
}

export default function Navigation({ favoriteCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <span className="text-xl font-bold tracking-tight text-slate-900">Каталог<span className="text-teal-700">.</span></span>
        <nav aria-label="Основная навигация" className="flex flex-wrap gap-1 text-sm font-semibold">
          <NavLink end to="/" className={({ isActive }) => isActive ? 'rounded-lg bg-teal-800 px-3 py-2 text-white' : 'rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100'}>Каталог</NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? 'rounded-lg bg-teal-800 px-3 py-2 text-white' : 'rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100'}>Избранное ({favoriteCount})</NavLink>
        </nav>
      </div>
    </header>
  )
}
