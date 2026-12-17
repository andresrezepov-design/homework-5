import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

interface ProductPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({ products, status, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams<{ id: string }>()
  const product = products.find((item) => String(item.id) === id)
  if (status !== 'success') return <RequestState status={status} />

  if (!product) {
    return (
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold">Товар не найден</h1>
        <Link to="/" className="font-semibold text-teal-800 underline">В каталог</Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)
  return (
    <section className="space-y-5">
      <Link to="/" className="inline-block font-medium text-teal-800 hover:underline">← В каталог</Link>
      <div className="max-w-2xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-sm font-semibold text-teal-800">Товар №{product.id}</p>
        <h1 className="break-words text-3xl font-bold text-slate-900">{product.title}</h1>
        <p className="break-words text-slate-600">Категория: {product.category}</p>
        <p className="text-slate-600">Цена: <span className="text-3xl font-bold text-slate-900">{product.price}</span></p>
        <button type="button" aria-pressed={isFavorite} onClick={() => onToggleFavorite(product.id)}
          className={isFavorite ? 'w-full rounded-lg border border-teal-700 bg-teal-50 px-4 py-3 font-semibold text-teal-900 hover:bg-teal-100 sm:w-auto' : 'w-full rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900 sm:w-auto'}>
          {isFavorite ? 'Удалить из избранного' : 'В избранное'}
        </button>
      </div>
    </section>
  )
}
