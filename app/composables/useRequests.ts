import type { MaybeRefOrGetter } from 'vue'
import type { ApiReference, ApiRequest, ApiRequestPage } from '#shared/types/api'
import { mapRequest, type RequestReferences } from '~/utils/map-request'

type Query = Record<string, string | number | undefined>

export function useRequestReferences() {
  const fetch = useRequestFetch()
  const baseURL = useRuntimeConfig().public.apiBase
  return useAsyncData('request-references', async (): Promise<RequestReferences> => {
    const [users, customers, categories] = await Promise.all([
      fetch<ApiReference[]>('/api/users', { baseURL }),
      fetch<ApiReference[]>('/api/customers', { baseURL }),
      fetch<ApiReference[]>('/api/categories', { baseURL })
    ])
    return { users, customers, categories }
  }, { lazy: true })
}

export function useRequests(query: MaybeRefOrGetter<Query>, key: string) {
  const result = useFetch<ApiRequestPage>('/api/requests', {
    key, baseURL: useRuntimeConfig().public.apiBase, query: computed(() => toValue(query)), lazy: true, retry: 0, dedupe: 'cancel',
    server: toValue(query).scenario !== 'loading'
  })
  const references = useRequestReferences()
  const items = computed(() => {
    const catalogs = references.data.value
    return catalogs ? result.data.value?.items.map(item => mapRequest(item, catalogs)) ?? [] : []
  })
  return { ...result, references, items }
}

export function useRequestDetail(id: MaybeRefOrGetter<string>, scenario: MaybeRefOrGetter<string>) {
  const result = useFetch<ApiRequest>(() => '/api/requests/' + encodeURIComponent(toValue(id)), {
    baseURL: useRuntimeConfig().public.apiBase, query: computed(() => ({ scenario: toValue(scenario) || undefined })), lazy: true, retry: 0,
    server: toValue(scenario) !== 'loading'
  })
  const references = useRequestReferences()
  const request = computed(() => {
    const catalogs = references.data.value
    const item = result.data.value
    return catalogs && item ? mapRequest(item, catalogs) : null
  })
  return { ...result, references, request }
}
