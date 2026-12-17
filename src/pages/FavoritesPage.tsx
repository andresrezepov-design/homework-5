import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({ products, status, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  const favorites = products.filter((product) => favoriteIds.includes(product.id))
  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-bold text-slate-900">Избранное</h1>
      <RequestState status={status} />
      {status === 'success' && (favorites.length === 0 ? (
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6">
          <p>В избранном пока ничего нет</p>
          <Link to="/" className="inline-block font-semibold text-teal-800 underline">Перейти в каталог</Link>
        </div>
      ) : <ProductList products={favorites} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />)}
    </section>
  )
}
