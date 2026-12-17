import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoriteCount: number
}

export default function Navigation({ favoriteCount }: NavigationProps) {
  function linkClass({ isActive }: { isActive: boolean }) {
    return isActive ? 'font-bold text-blue-700 underline' : 'hover:underline'
  }

  return (
    <header className="border-b border-gray-300 bg-white">
      <nav aria-label="Основная навигация" className="mx-auto flex max-w-5xl flex-wrap gap-5 px-4 py-4">
        <NavLink to="/" end className={linkClass}>Каталог</NavLink>
        <NavLink to="/favorites" className={linkClass}>
          Избранное ({favoriteCount})
        </NavLink>
      </nav>
    </header>
  )
}
