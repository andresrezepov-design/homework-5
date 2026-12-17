import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="mb-3 w-fit max-w-full break-words rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">{product.category}</p>
      <h2 className="mb-3 break-words text-lg font-semibold leading-snug text-slate-900">
        <Link to={`/products/${product.id}`} className="hover:text-teal-800 hover:underline">{product.title}</Link>
      </h2>
      <p className="mb-5 text-sm text-slate-500">Цена: <span className="text-2xl font-bold text-slate-900">{product.price}</span></p>
      <div className="mt-auto flex flex-col gap-2">
        <Link to={`/products/${product.id}`} className="rounded-lg border border-slate-200 px-3 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-100">Подробнее</Link>
        <button type="button" aria-pressed={isFavorite} onClick={() => onToggleFavorite(product.id)}
          className={isFavorite ? 'rounded-lg border border-teal-700 bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-900 hover:bg-teal-100' : 'rounded-lg bg-teal-800 px-3 py-2 text-sm font-semibold text-white hover:bg-teal-900'}>
          {isFavorite ? 'Удалить из избранного' : 'В избранное'}
        </button>
      </div>
    </article>
  )
}
