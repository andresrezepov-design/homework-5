import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
  onReset: () => void
  disabled: boolean
}

export default function SearchForm({ onSearch, onReset, disabled }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()
    if (!query) {
      setError('Введите название товара')
      return
    }
    if (query.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }
    setError('')
    onSearch(query)
  }

  function handleReset() {
    setValue('')
    setError('')
    onReset()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <label htmlFor="product-search" className="mb-2 block text-sm font-semibold text-slate-700">Название товара</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input id="product-search" type="search" value={value} onChange={(event) => setValue(event.target.value)}
          placeholder="Например, mascara" disabled={disabled} aria-invalid={Boolean(error)}
          aria-describedby={error ? 'search-error' : undefined}
          className="min-w-0 w-full flex-1 rounded-lg border border-slate-300 px-3 py-2.5 text-base outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-200 disabled:bg-slate-100" />
        <button type="submit" disabled={disabled} className="rounded-lg bg-teal-800 px-5 py-2.5 font-semibold text-white hover:bg-teal-900 disabled:opacity-50">Найти</button>
        <button type="button" onClick={handleReset} disabled={disabled} className="rounded-lg border border-slate-300 px-4 py-2.5 text-slate-700 hover:bg-slate-100 disabled:opacity-50">Сбросить</button>
      </div>
      {error && <p id="search-error" role="alert" className="mt-2 text-sm font-medium text-red-700">{error}</p>}
    </form>
  )
}
