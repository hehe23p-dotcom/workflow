import type { AddCommentInput } from '#shared/types/api'
import { findRequest } from '#server/utils/request-store'
import { requiredText } from '#server/utils/request-input'

export default defineEventHandler(async event => {
  const request = findRequest(getRouterParam(event, 'id'))
  const body = await readBody<Partial<AddCommentInput> | null>(event)
  const author = requiredText(body?.author, 80)
  const text = requiredText(body?.text, 5000)
  const time = new Date().toISOString()
  const comments = request.comments ??= []
  const timeline = request.timeline ??= []
  comments.push({ id: crypto.randomUUID(), author, text, time })
  timeline.push({ id: crypto.randomUUID(), time, text: `${author} — новый комментарий` })
  return request
})

