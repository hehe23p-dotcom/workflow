import type { UpdateRequestInput } from '#shared/types/api'
import { findRequest } from '#server/utils/request-store'
import { requestPriority } from '#server/utils/request-input'
import { users } from '#server/utils/references'

export default defineEventHandler(async event => {
  const request = findRequest(getRouterParam(event, 'id'))
  const body = await readBody<Partial<UpdateRequestInput> | null>(event)
  const priority = requestPriority(body?.priority)
  const user = users.find(item => item.id === body?.assigneeId)
  if (!user && body?.assigneeId !== '') throw createError({ statusCode: 400, statusMessage: 'Invalid assignee' })
  const changes = []
  if (request.assigneeId !== user?.id) changes.push(user ? `Исполнитель: ${user.name}` : 'Назначение снято')
  if (request.priority !== priority) changes.push('Приоритет изменён')
  if (!changes.length) return request
  request.assigneeId = user?.id
  request.priority = priority
  if (request.status === 'new' && user) request.status = 'assigned'
  if (request.status === 'assigned' && !user) request.status = 'new'
  const timeline = request.timeline ??= []
  timeline.push({ id: crypto.randomUUID(), time: new Date().toISOString(), text: changes.join(' · ') })
  return request
})

