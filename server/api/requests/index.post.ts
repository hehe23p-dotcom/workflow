import type { CreateRequestInput } from '#shared/types/api'
import { addRequest } from '#server/utils/request-store'
import { customers } from '#server/utils/references'
import { requestPriority, requiredText } from '#server/utils/request-input'

export default defineEventHandler(async event => {
  const body = await readBody<Partial<CreateRequestInput> | null>(event)
  const customer = customers.find(item => item.id === body?.customerId)
  if (!customer) throw createError({ statusCode: 400, statusMessage: 'Invalid customer' })
  const request = addRequest({
    title: requiredText(body?.title, 140), description: requiredText(body?.description, 5000),
    customerId: customer.id, priority: requestPriority(body?.priority), author: requiredText(body?.author, 80)
  })
  setResponseStatus(event, 201)
  return request
})
