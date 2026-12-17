import type { LoadStatus } from '../types'

interface RequestStateProps {
  status: LoadStatus
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return <p role="status" className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-700">Загрузка товаров…</p>
  }
  if (status === 'error') {
    return <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-6 font-medium text-red-800">Не удалось загрузить товары</p>
  }
  return null
}
