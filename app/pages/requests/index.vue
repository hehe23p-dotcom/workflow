<script setup lang="ts">
const { app: { baseURL } } = useRuntimeConfig()
import { parseRequestQuery } from '#shared/utils/request-query'
import { requestErrorMessage } from '~/utils/request-errors'
import type { RequestFilters as Filters } from '~/types/request'

useHead({ title: 'Заявки — WorkFlow' })
const route = useRoute()
const router = useRouter()
const createOpen = ref(false)
const query = computed(() => parseRequestQuery(route.query))
const searchDraft = ref(query.value.search)
const apiQuery = computed(() => ({
  search: query.value.search || undefined,
  status: query.value.status || undefined,
  priority: query.value.priority || undefined,
  assignment: query.value.assignment || undefined,
  sort: query.value.sort,
  page: query.value.page,
  scenario: query.value.scenario || undefined
}))
const { data, items, status, error, refresh, references } = useRequests(apiQuery, 'requests-index')
const referenceStatus = references.status
const catalogs = references.data
const failure = computed(() => error.value ?? references.error.value)
const loading = computed(() => ['idle', 'pending'].includes(status.value) || ['idle', 'pending'].includes(referenceStatus.value))
const ready = computed(() => !loading.value && !failure.value && !!data.value?.total)
const hasFilters = computed(() => !!(query.value.search || query.value.status || query.value.priority || query.value.assignment || query.value.sort !== 'newest'))
const filters = computed<Filters>(() => ({ ...query.value, search: searchDraft.value }))
const backQuery = computed(() => ({ ...route.query, scenario: undefined }))

function changeQuery(next: Partial<ReturnType<typeof parseRequestQuery>>, replace = false) {
  const merged = { ...query.value, ...next }
  const destination = {
    query: {
      search: merged.search.trim() || undefined,
      status: merged.status || undefined,
      priority: merged.priority || undefined,
      assignment: merged.assignment || undefined,
      sort: merged.sort === 'newest' ? undefined : merged.sort,
      page: merged.page > 1 ? String(merged.page) : undefined,
      scenario: merged.scenario || undefined
    }
  }
  return replace ? router.replace(destination) : router.push(destination)
}

const debounced = useDebounce((value: string) => {
  if (value.trim() !== query.value.search) void changeQuery({ search: value, page: 1 }, true)
}, 350)

watch(() => route.fullPath, () => {
  debounced.cancel()
  searchDraft.value = query.value.search
})

function updateFilters(next: Filters) {
  const changed = next.status !== query.value.status || next.priority !== query.value.priority
    || next.assignment !== query.value.assignment || next.sort !== query.value.sort
  searchDraft.value = next.search
  if (!changed) {
    debounced.schedule(next.search)
    return
  }
  debounced.cancel()
  void changeQuery({ ...next, page: 1 })
}

function reset() {
  debounced.cancel()
  searchDraft.value = ''
  void changeQuery({ search: '', status: '', priority: '', assignment: '', sort: 'newest', page: 1, scenario: '' })
}

async function retry() {
  const retryCatalogs = references.error.value ? references.refresh() : Promise.resolve()
  if (['429', '500'].includes(query.value.scenario)) await changeQuery({ scenario: '' }, true)
  else await refresh()
  await retryCatalogs
}
</script>

<template>
  <div class="page-stack">
    <h1>{{ ready ? 'Рабочий день под контролем' : 'Заявки' }}</h1>
    <p class="muted">{{ ready ? 'Заявки, которые требуют вашего внимания' : 'Все обращения в одном месте' }}</p>
    <template v-if="ready && data">
      <UiCard v-if="query.scenario === 'partial'" role="status">
        <p>Часть данных заявки недоступна. Остальные обращения отображаются.</p>
      </UiCard>
      <UiCard v-if="query.search" class="search-summary" role="status">
        <p>По запросу «{{ query.search }}» найдено: {{ data.total }}</p>
        <UiButton variant="secondary" @click="changeQuery({ search: '', page: 1 })">Сбросить поиск</UiButton>
      </UiCard>
      <StatsGrid :counts="data.stats" />
      <h2>Заявки</h2>
    </template>
    <UiButton class="create-request-button" :disabled="!catalogs?.customers.length" @click="createOpen = true">
      Создать заявку
    </UiButton>
    <RequestFilters :model-value="filters" :reduced="!ready && !filters.assignment && filters.sort === 'newest'" @update:model-value="updateFilters" />
    <UiCard v-if="loading" class="list-state" aria-busy="true">
      <p role="status">Загружаем заявки…</p>
      <div v-for="n in 6" :key="n" class="skeleton-row" aria-hidden="true"><span /></div>
    </UiCard>
    <UiCard v-else-if="failure" class="list-state">
      <img :src="baseURL + 'assets/imgOctagonIconAlert.svg'" alt="" width="20" height="20">
      <h2>Не удалось загрузить заявки</h2>
      <p class="muted" role="alert">{{ requestErrorMessage(failure.statusCode) }}</p>
      <UiButton @click="retry">Повторить загрузку</UiButton>
    </UiCard>
    <UiCard v-else-if="!items.length" class="list-state">
      <img :src="baseURL + 'assets/imgOctagonIconSearch.svg'" alt="" width="20" height="20">
      <h2>Ничего не найдено</h2>
      <p class="muted">Попробуйте изменить запрос или сбросить фильтры.</p>
      <UiButton variant="secondary" :disabled="!hasFilters && !query.scenario" @click="reset">Сбросить фильтры</UiButton>
    </UiCard>
    <template v-else-if="data">
      <RequestList :requests="items" :link-query="backQuery" />
      <nav class="pagination" aria-label="Пагинация">
        <p class="caption muted" aria-live="polite">
          Показано {{ (data.page - 1) * data.pageSize + 1 }}–{{ Math.min(data.page * data.pageSize, data.total) }} из {{ data.total }}
        </p>
        <div class="actions">
          <UiButton variant="secondary" :disabled="data.page === 1" @click="changeQuery({ page: data.page - 1 })">Назад</UiButton>
          <UiButton v-for="n in data.totalPages" :key="n" :variant="data.page === n ? 'secondary' : 'ghost'" :aria-current="data.page === n ? 'page' : undefined" :aria-label="'Страница ' + n" @click="changeQuery({ page: n })">{{ n }}</UiButton>
          <UiButton variant="secondary" :disabled="data.page === data.totalPages" @click="changeQuery({ page: data.page + 1 })">Далее</UiButton>
        </div>
      </nav>
    </template>
    <CreateRequestModal v-model="createOpen" :customers="catalogs?.customers ?? []" />
  </div>
</template>

