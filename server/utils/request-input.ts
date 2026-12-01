import { requestPriorities, type Priority } from '#shared/types/api'

export function requiredText(value: unknown, max: number): string {
  if (typeof value === 'string' && value.trim() && value.trim().length <= max) return value.trim()
  throw createError({ statusCode: 400, statusMessage: 'Invalid text field' })
}

export function requestPriority(value: unknown): Priority {
  const priority = requestPriorities.find(item => item === value)
  if (priority) return priority
  throw createError({ statusCode: 400, statusMessage: 'Invalid priority' })
}
