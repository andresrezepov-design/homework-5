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
  const filtered = products.filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <section className="space-y-5">
      <div className="rounded-2xl bg-slate-900 px-5 py-7 text-white sm:px-8 sm:py-9">
        <p className="mb-2 text-sm font-medium text-teal-200">DummyJSON · ДЗ 5</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Каталог товаров</h1>
        <p className="mt-2 text-slate-300">Найдите нужный товар и добавьте его в избранное.</p>
      </div>
      <SearchForm onSearch={setQuery} onReset={() => setQuery('')} disabled={status !== 'success'} />
      <RequestState status={status} />
      {status === 'success' && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">{query ? 'Результаты поиска' : 'Все товары'}</h2>
            <p className="text-sm text-slate-600" role="status">Найдено: {filtered.length} из {products.length}</p>
          </div>
          {filtered.length === 0 ? (
            <p className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-700">Ничего не найдено</p>
          ) : (
            <ProductList products={filtered} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
          )}
        </>
      )}
    </section>
  )
}
