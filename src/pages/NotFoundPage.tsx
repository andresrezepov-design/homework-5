import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <p className="text-sm font-bold text-teal-800">404</p>
      <h1 className="text-3xl font-bold text-slate-900">Маршрут не найден</h1>
      <p className="text-slate-600">Такой страницы нет. Вернитесь к списку товаров.</p>
      <Link to="/" className="inline-block font-semibold text-teal-800 underline">В каталог</Link>
    </section>
  )
}
