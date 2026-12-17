import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col rounded-lg border border-gray-300 bg-white p-4">
      <h2 className="mb-2 break-words text-lg font-semibold">{product.title}</h2>
      <p className="break-words text-sm text-gray-600">Категория: {product.category}</p>
      <p className="mb-4 mt-2">Цена: <b>{product.price}</b></p>
      <div className="mt-auto flex flex-col gap-2">
        <Link to={`/products/${product.id}`} className="text-blue-700 underline">
          Подробнее
        </Link>
        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
          className="rounded border border-blue-700 px-3 py-2 text-blue-700 hover:bg-blue-50"
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
      </div>
    </article>
  )
}
