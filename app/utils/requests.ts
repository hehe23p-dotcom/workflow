import type { Priority, RequestStatus } from '~/types/request'
export const statuses: Record<RequestStatus, string> = { new: 'Новая', assigned: 'Назначена', 'in-progress': 'В работе', waiting: 'Ожидание', resolved: 'Решена', closed: 'Закрыта' }
export const priorities: Record<Priority, string> = { critical: 'Критический', high: 'Высокий', normal: 'Обычный', low: 'Низкий' }
export const statusOptions = Object.entries(statuses).map(([value, label]) => ({ value, label }))
export const priorityOptions = Object.entries(priorities).map(([value, label]) => ({ value, label }))
export function formatTime(iso: string) { return new Intl.DateTimeFormat('ru', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Novosibirsk' }).format(new Date(iso)) }
export function formatDate(iso: string) { return new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'long', timeZone: 'Asia/Novosibirsk' }).format(new Date(iso)) }
