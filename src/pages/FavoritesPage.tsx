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
    <section>
      <h1 className="mb-5 text-2xl font-bold">Избранное</h1>
      <RequestState status={status} />
      {status === 'success' && (
        favorites.length === 0 ? (
          <p>В избранном пока ничего нет</p>
        ) : (
          <ProductList products={favorites} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
        )
      )}
    </section>
  )
}
