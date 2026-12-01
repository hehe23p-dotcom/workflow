import { requestPriorities, type ApiRequestPage } from '#shared/types/api'
import { parseRequestQuery } from '#shared/utils/request-query'
import { requests } from '#server/utils/request-store'
import { runRequestScenario } from '#server/utils/request-scenario'

export default defineEventHandler(async (event): Promise<ApiRequestPage> => {
  const query = parseRequestQuery(getQuery(event))
  await runRequestScenario(event, query.scenario)
  const term = query.search.replace(/^#/, '').toLocaleLowerCase('ru')
  const matches = query.scenario === 'empty' ? [] : requests.filter(request => {
    if (term && !`${request.id} ${request.title ?? ''}`.toLocaleLowerCase('ru').includes(term)) return false
    if (query.status && query.status !== request.status) return false
    if (query.priority && query.priority !== request.priority) return false
    if (query.assignment === 'unassigned') return !request.assigneeId
    if (query.assignment === 'mine') return request.assigneeId === 'operator'
    return true
  })
  matches.sort((a, b) => {
    if (query.sort === 'oldest') return a.id - b.id
    if (query.sort === 'priority') {
      return requestPriorities.indexOf(a.priority) - requestPriorities.indexOf(b.priority) || b.id - a.id
    }
    return b.id - a.id
  })
  const pageSize = 12
  const totalPages = Math.max(1, Math.ceil(matches.length / pageSize))
  const page = Math.min(query.page, totalPages)
  const stats: ApiRequestPage['stats'] = { new: 0, assigned: 0, 'in-progress': 0, waiting: 0, resolved: 0, closed: 0 }
  for (const request of requests) stats[request.status]++
  const items = matches.slice((page - 1) * pageSize, page * pageSize).map(request => {
    if (query.scenario === 'partial' && request.id === 1038) {
      return { ...request, title: undefined, customerId: undefined }
    }
    return request
  })
  return { items, page, pageSize, total: matches.length, totalPages, stats }
})
