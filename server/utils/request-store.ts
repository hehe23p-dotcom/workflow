import { seedRequests } from './seed-requests'
import type { ApiRequest, CreateRequestInput } from '#shared/types/api'

export const requests = seedRequests()
let nextId = Math.max(...requests.map(request => request.id)) + 1

export function findRequest(id: string | undefined): ApiRequest {
  const request = requests.find(item => String(item.id) === id)
  if (!request) throw createError({ statusCode: 404, statusMessage: 'Request not found' })
  return request
}

export function addRequest(input: CreateRequestInput): ApiRequest {
  const createdAt = new Date().toISOString()
  const request: ApiRequest = {
    id: nextId++, title: input.title, description: input.description,
    priority: input.priority, customerId: input.customerId, categoryId: 'support',
    status: 'new', createdAt, comments: [],
    timeline: [{ id: crypto.randomUUID(), time: createdAt, text: `${input.author} — создание заявки` }]
  }
  requests.push(request)
  return request
}

