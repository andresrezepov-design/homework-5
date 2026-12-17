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
    if (query.length === 0) {
      setError('Введите название товара')
      return
    }
    if (query.length === 1) {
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
    <form onSubmit={handleSubmit} className="mb-5">
      <label htmlFor="search" className="mb-2 block">Название товара</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="search"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'search-error' : undefined}
          className="min-w-0 flex-1 rounded border border-gray-400 bg-white px-3 py-2"
        />
        <button type="submit" disabled={disabled} className="rounded bg-blue-700 px-4 py-2 text-white disabled:opacity-50">
          Найти
        </button>
        <button type="button" onClick={handleReset} disabled={disabled} className="rounded border border-gray-400 bg-white px-4 py-2 disabled:opacity-50">
          Сбросить
        </button>
      </div>
      {error && <p id="search-error" role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </form>
  )
}
