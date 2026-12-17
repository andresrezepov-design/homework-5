import type { LoadStatus } from '../types'

interface RequestStateProps {
  status: LoadStatus
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return <p role="status">Загрузка товаров…</p>
  }
  if (status === 'error') {
    return <p role="alert" className="text-red-700">Не удалось загрузить товары</p>
  }
  return null
}
