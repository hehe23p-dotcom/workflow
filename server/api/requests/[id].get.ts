import { findRequest } from '#server/utils/request-store'
import { runRequestScenario } from '#server/utils/request-scenario'

export default defineEventHandler(async event => {
  const scenario = getQuery(event).scenario
  if (typeof scenario === 'string') await runRequestScenario(event, scenario)
  const request = findRequest(getRouterParam(event, 'id'))
  if (scenario === 'long' && request.id === 1042) {
    return {
      ...request,
      title: 'После обновления корпоративной CRM сотрудники отдела продаж не могут войти в систему и открыть карточки клиентов',
      status: 'in-progress' as const,
      assigneeId: 'alexandra',
      comments: [
        ...(request.comments ?? []),
        { id: 'long-2', author: 'Брунгильда Брунгильдовна', text: 'Заявку приняла. Проверяем права доступа.', time: '2026-10-05T02:25:00.000Z' },
        { id: 'long-3', author: 'Брунгильда Брунгильдовна', text: 'Нашла причину: после обновления сбросилась группа доступа.', time: '2026-10-05T03:05:00.000Z' }
      ]
    }
  }
  return request
})
