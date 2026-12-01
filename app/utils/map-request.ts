import type { ApiReference, ApiRequest } from '#shared/types/api'
import type { SupportRequest } from '~/types/request'

export interface RequestReferences {
  users: ApiReference[]
  customers: ApiReference[]
  categories: ApiReference[]
}

export function mapRequest(request: ApiRequest, references: RequestReferences): SupportRequest {
  return {
    id: request.id,
    title: request.title?.trim() || 'Без названия',
    status: request.status,
    priority: request.priority,
    createdAt: request.createdAt,
    assigneeId: request.assigneeId ?? '',
    assignee: references.users.find(user => user.id === request.assigneeId)?.name ?? '',
    client: references.customers.find(customer => customer.id === request.customerId)?.name ?? 'Клиент не указан',
    category: references.categories.find(category => category.id === request.categoryId)?.name ?? 'Не указана',
    description: request.description ?? 'Описание не указано.',
    comments: request.comments ?? [],
    timeline: request.timeline ?? []
  }
}
