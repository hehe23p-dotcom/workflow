import type { ApiReference } from '#shared/types/api'

export const users: ApiReference[] = [
  { id: 'brunhilda', name: 'Брунгильда Б.' },
  { id: 'oleg', name: 'Олег С.' },
  { id: 'operator', name: 'Анна Кузнецова' },
  { id: 'alexandra', name: 'Александра Константиновна Рождественская-Соколова' }
]
export const customers: ApiReference[] = [
  { id: 'vector', name: 'АО «Вектор»' },
  { id: 'sphere', name: 'ООО «Сфера»' },
  { id: 'pulse', name: 'ООО «Пульс»' }
]
export const categories: ApiReference[] = [
  { id: 'access', name: 'Доступ и учётные записи' },
  { id: 'support', name: 'Техническая поддержка' }
]
