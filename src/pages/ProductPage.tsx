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
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)

  if (status !== 'success') {
    return <RequestState status={status} />
  }

  if (!product) {
    return (
      <section>
        <h1 className="mb-3 text-2xl font-bold">Товар не найден</h1>
        <Link to="/" className="text-blue-700 underline">В каталог</Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)
  return (
    <section>
      <Link to="/" className="text-blue-700 underline">В каталог</Link>
      <div className="mt-4 max-w-xl space-y-3 rounded-lg border border-gray-300 bg-white p-4">
        <h1 className="break-words text-2xl font-bold">{product.title}</h1>
        <p className="break-words">Категория: {product.category}</p>
        <p>Цена: <b>{product.price}</b></p>
        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
          className="rounded border border-blue-700 px-3 py-2 text-blue-700 hover:bg-blue-50"
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
      </div>
    </section>
  )
}
