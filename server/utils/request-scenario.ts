import type { H3Event } from 'h3'

export async function runRequestScenario(event: H3Event, scenario: string) {
  if (scenario === '429') {
    setResponseHeader(event, 'Retry-After', 1)
    throw createError({ statusCode: 429, statusMessage: 'Too Many Requests' })
  }
  if (scenario === '500') throw createError({ statusCode: 500, statusMessage: 'Temporary Server Error' })
  if (scenario === 'loading') await new Promise(resolve => setTimeout(resolve, 1800))
}

