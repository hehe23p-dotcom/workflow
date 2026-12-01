<script setup lang="ts">
const { app: { baseURL } } = useRuntimeConfig()
import { priorityOptions, formatTime, formatDate } from '~/utils/requests'
import { requestErrorMessage } from '~/utils/request-errors'
import { parseRequestQuery } from '#shared/utils/request-query'
import type { AddCommentInput, ApiRequest, Priority, UpdateRequestInput } from '#shared/types/api'

const route = useRoute()
const router = useRouter()
const { public: { apiBase } } = useRuntimeConfig()
const { profile, notice } = useWorkflow()
const id = computed(() => String(route.params.id))
const scenario = computed(() => parseRequestQuery(route.query).scenario)
const backQuery = computed(() => ({ ...route.query, scenario: undefined }))
const { request, data, status, error, refresh, references } = useRequestDetail(id, scenario)
const loading = computed(() => ['idle', 'pending'].includes(status.value) || ['idle', 'pending'].includes(references.status.value))
const failure = computed(() => error.value ?? references.error.value)
const comment = ref('')
const assignee = ref('')
const priority = ref('normal')
const saving = ref(false)
const mutationError = ref('')
const assigneeOptions = computed(() => [
  { value: '', label: 'Не назначен' },
  ...(references.data.value?.users.map(user => ({ value: user.id, label: user.name })) ?? [])
])
watch(request, item => {
  if (item) {
    assignee.value = item.assigneeId
    priority.value = item.priority
  }
}, { immediate: true })
watch(id, () => {
  comment.value = ''
  mutationError.value = ''
})
useHead({ title: computed(() => (request.value?.title || 'Заявка') + ' — WorkFlow') })

async function retry() {
  const retryCatalogs = references.error.value ? references.refresh() : Promise.resolve()
  if (['429', '500'].includes(scenario.value)) await router.replace({ query: backQuery.value })
  else await refresh()
  await retryCatalogs
}

async function mutate(method: 'POST' | 'PATCH', body: AddCommentInput | UpdateRequestInput) {
  if (!request.value || saving.value) return
  const currentId = request.value.id
  const endpoint = '/api/requests/' + currentId + (method === 'POST' ? '/comments' : '')
  saving.value = true
  mutationError.value = ''
  try {
    const updated = await $fetch<ApiRequest>(endpoint, { baseURL: apiBase, method, body })
    if (String(currentId) !== id.value) return
    data.value = updated
    if (method === 'POST') comment.value = ''
    notice.value = method === 'POST' ? 'Комментарий отправлен' : 'Параметры заявки сохранены'
  } catch {
    if (String(currentId) === id.value) mutationError.value = 'Не удалось сохранить изменения. Попробуйте ещё раз.'
  } finally {
    saving.value = false
  }
}

function submitComment() {
  if (comment.value.trim()) return mutate('POST', { text: comment.value, author: profile.value.name })
}

function save() {
  return mutate('PATCH', { assigneeId: assignee.value, priority: priority.value as Priority })
}
</script>

<template>
  <div class="page-stack detail-page">
    <NuxtLink class="button button--ghost back-link" :to="{ path: '/requests', query: backQuery }">← К списку заявок</NuxtLink>
    <template v-if="loading">
      <p class="muted" role="status">Загружаем заявку…</p>
      <div class="detail-grid detail-skeleton" aria-busy="true" aria-hidden="true">
        <div class="detail-history">
          <UiCard v-for="(rows, index) in [3, 7, 3]" :key="index">
            <span v-for="n in rows" :key="n" class="skeleton" />
          </UiCard>
        </div>
        <UiCard><span v-for="n in 9" :key="n" class="skeleton" /></UiCard>
      </div>
    </template>
    <UiCard v-else-if="failure?.statusCode === 404" class="list-state">
      <h1>Заявка не найдена</h1>
      <p class="muted">Проверьте номер заявки или вернитесь к списку.</p>
    </UiCard>
    <UiCard v-else-if="failure" class="list-state">
      <img :src="baseURL + 'assets/imgOctagonIconAlert.svg'" alt="" width="20" height="20">
      <h2>Не удалось загрузить заявку</h2>
      <p class="muted" role="alert">{{ requestErrorMessage(failure.statusCode) }}</p>
      <UiButton @click="retry">Повторить загрузку</UiButton>
    </UiCard>
    <template v-else-if="request">
      <h1>{{ request.title }}</h1>
      <p class="muted">#{{ request.id }} · Создана {{ formatDate(request.createdAt) }}, {{ formatTime(request.createdAt) }}</p>
      <div class="actions"><StatusBadge :status="request.status" /><PriorityBadge :priority="request.priority" /></div>
      <p v-if="mutationError" role="alert">{{ mutationError }}</p>
      <div class="detail-grid">
        <div class="detail-history">
          <UiCard title="Описание проблемы"><p>{{ request.description }}</p></UiCard>
          <UiCard :title="'Комментарии · ' + request.comments.length">
            <article v-for="item in request.comments" :key="item.id" class="comment">
              <p class="caption muted">{{ item.author }} · {{ formatTime(item.time) }}</p>
              <p>{{ item.text }}</p>
            </article>
            <p v-if="!request.comments.length" class="muted">Комментариев пока нет. Начните обсуждение.</p>
            <form class="stack" @submit.prevent="submitComment">
              <UiField v-model="comment" label="Ваш комментарий" placeholder="Напишите сообщение…" multiline maxlength="5000" />
              <UiButton type="submit" :disabled="!comment.trim() || saving">Отправить комментарий</UiButton>
            </form>
          </UiCard>
          <UiCard title="История заявки">
            <ol class="timeline">
              <li v-for="event in request.timeline" :key="event.id">
                <time :datetime="event.time">{{ formatTime(event.time) }}</time><span>{{ event.text }}</span>
              </li>
            </ol>
          </UiCard>
        </div>
        <UiCard title="Параметры" class="request-parameters">
          <p class="caption muted">Клиент</p><p>{{ request.client }}</p>
          <p class="caption muted">Категория</p><p>{{ request.category }}</p>
          <form class="stack" @submit.prevent="save">
            <UiField v-model="assignee" label="Исполнитель" :options="assigneeOptions" />
            <UiField v-model="priority" label="Приоритет" :options="priorityOptions" />
            <p class="caption muted">Срок решения</p>
            <p class="accent">{{ formatDate(request.createdAt) }}, 13:14</p>
            <UiButton type="submit" :disabled="saving">{{ request.assignee ? 'Сохранить параметры' : 'Назначить исполнителя' }}</UiButton>
          </form>
        </UiCard>
      </div>
    </template>
  </div>
</template>


