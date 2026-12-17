import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import type { Product } from './types'
import type { LoadStatus, ProductsResponse } from './types'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        const data: ProductsResponse = await response.json()
        if (!Array.isArray(data.products)) {
          throw new Error('Некорректный ответ API')
        }

        if (!controller.signal.aborted) {
          setProducts(data.products)
          setStatus('success')
        }
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    void loadProducts()
    return () => controller.abort()
  }, [])

  function toggleFavorite(id: number) {
    setFavoriteIds((ids) => {
      if (ids.includes(id)) {
        return ids.filter((favoriteId) => favoriteId !== id)
      }
      return [...ids, id]
    })
  }

  const pageProps = {
    products,
    status,
    favoriteIds,
    onToggleFavorite: toggleFavorite,
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navigation favoriteCount={favoriteIds.length} />
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <Routes>
          <Route
            path="/"
            element={<CatalogPage {...pageProps} />}
          />
          <Route
            path="/favorites"
            element={<FavoritesPage {...pageProps} />}
          />
          <Route
            path="/products/:id"
            element={<ProductPage {...pageProps} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
