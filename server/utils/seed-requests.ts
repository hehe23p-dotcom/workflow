import type { ApiRequest, RequestStatus, Priority } from '#shared/types/api'
import { users, customers, categories } from './references'
const rows: [string, string, string, RequestStatus, Priority][] = [
  ['Не работает доступ к CRM', 'АО «Вектор»', '', 'new', 'high'],
  ['Ошибка выгрузки отчёта', 'ООО «Сфера»', '', 'new', 'critical'],
  ['Подключить нового сотрудника', 'АО «Вектор»', 'Брунгильда Б.', 'assigned', 'normal'],
  ['Обновить сертификат', 'ООО «Пульс»', 'Брунгильда Б.', 'waiting', 'high'],
  ['Настроить резервное копирование', 'ООО «Сфера»', 'Олег С.', 'in-progress', 'normal'],
  ['Сбой печати документов', 'ООО «Пульс»', 'Брунгильда Б.', 'resolved', 'low'],
  ['Изменить права доступа', 'АО «Вектор»', '', 'new', 'normal'],
  ['Ошибка авторизации в кабинете', 'ООО «Пульс»', 'Олег С.', 'assigned', 'high'],
  ['Подключить почтовый ящик', 'ООО «Сфера»', 'Брунгильда Б.', 'closed', 'low'],
  ['Недоступен файловый сервер', 'АО «Вектор»', 'Брунгильда Б.', 'in-progress', 'critical'],
  ['Изменить контакты компании', 'ООО «Пульс»', 'Олег С.', 'closed', 'low'],
  ['Проверить интеграцию', 'ООО «Сфера»', 'Брунгильда Б.', 'waiting', 'normal'],
  ['Настроить VPN', 'АО «Вектор»', '', 'new', 'high'],
  ['Восстановить удалённый файл', 'ООО «Сфера»', '', 'new', 'normal'],
  ['Установить обновление', 'ООО «Пульс»', '', 'new', 'low'],
  ['Проверить доступ к базе', 'АО «Вектор»', 'Анна Кузнецова', 'in-progress', 'high'],
  ['Настроить уведомления', 'ООО «Сфера»', 'Олег С.', 'in-progress', 'normal'],
  ['Согласовать замену оборудования', 'ООО «Пульс»', 'Анна Кузнецова', 'waiting', 'normal'],
  ['Уточнить реквизиты', 'АО «Вектор»', 'Брунгильда Б.', 'waiting', 'low'],
  ['Восстановить пароль', 'ООО «Сфера»', 'Олег С.', 'resolved', 'normal'],
  ['Подключить рабочее место', 'ООО «Пульс»', 'Анна Кузнецова', 'assigned', 'high'],
  ['Перенести архив', 'АО «Вектор»', 'Олег С.', 'assigned', 'normal'],
  ['Настроить сканер', 'ООО «Сфера»', 'Брунгильда Б.', 'closed', 'low'],
  ['Продлить лицензию', 'ООО «Пульс»', 'Олег С.', 'closed', 'normal']
]
export function seedRequests(): ApiRequest[] {
  return rows.map(([title, client, assignee, status, priority], index) => {
    const createdAt = new Date(Date.UTC(2026, 9, 5, 2, 14 - index * 15)).toISOString()
    return { id: 1042 - index, title, status, priority, createdAt,
      customerId: customers.find(item => item.name === client)?.id,
      assigneeId: users.find(item => item.name === assignee)?.id,
      categoryId: categories[index === 0 ? 0 : 1]?.id,
      description: index === 0 ? 'После обновления не удаётся войти в CRM. При попытке входа появляется сообщение «Доступ запрещён». Проблема затрагивает отдел продаж.' : `${title}. Просим проверить проблему и сообщить о результате. Обращение от компании ${client}.`,
      comments: [{ id: `comment-${index}`, author: 'Мария Смирнова', text: index === 0 ? 'Не можем войти с рабочих компьютеров. Нужна помощь.' : 'Пожалуйста, сообщите, когда можно ожидать решение.', time: createdAt }],
      timeline: [{ id: `created-${index}`, text: 'Мария создала заявку', time: createdAt }]
    }
  })
}
