import { requestPriorities, requestStatuses } from '../types/api'

export function parseRequestQuery(query: Record<string, unknown>) {
  function scalar(key: string): string {
    const value = query[key]
    return typeof value === 'string' ? value : ''
  }
  function choice(key: string, options: readonly string[], fallback = '') {
    const value = scalar(key)
    return options.includes(value) ? value : fallback
  }
  const page = Number(scalar('page'))
  return {
    search: scalar('search').trim().slice(0, 140),
    status: choice('status', requestStatuses),
    priority: choice('priority', requestPriorities),
    assignment: choice('assignment', ['unassigned', 'mine']),
    sort: choice('sort', ['newest', 'oldest', 'priority'], 'newest'),
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    scenario: choice('scenario', ['429', '500', 'empty', 'loading', 'partial', 'long'])
  }
}
