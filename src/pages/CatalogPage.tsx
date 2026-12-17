import { useState } from 'react'
import type { LoadStatus, Product } from '../types'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

interface CatalogPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, status, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [query, setQuery] = useState('')
  const filtered = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <section>
      <h1 className="mb-5 text-2xl font-bold">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} onReset={() => setQuery('')} disabled={status !== 'success'} />
      <RequestState status={status} />
      {status === 'success' && (
        <>
          {filtered.length === 0 ? (
            <p>Ничего не найдено</p>
          ) : (
            <>
              <p className="mb-3 text-sm text-gray-600">Товаров: {filtered.length}</p>
              <ProductList products={filtered} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
            </>
          )}
        </>
      )}
    </section>
  )
}
