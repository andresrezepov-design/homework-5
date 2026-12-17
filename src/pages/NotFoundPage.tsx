import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section>
      <h1 className="mb-3 text-2xl font-bold">Маршрут не найден</h1>
      <Link to="/" className="text-blue-700 underline">В каталог</Link>
    </section>
  )
}
