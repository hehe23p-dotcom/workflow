<script setup lang="ts">
import type { ApiRequestPage } from '#shared/types/api'
const props = defineProps<{ counts: ApiRequestPage['stats'] }>()
const stats = computed(() => [
  { title: 'Новые заявки', value: props.counts.new, detail: 'Ожидают назначения' },
  { title: 'В работе', value: props.counts['in-progress'], detail: 'Назначены исполнителям' },
  { title: 'Ожидают ответа', value: props.counts.waiting, detail: 'Нужна информация' },
  { title: 'Решены', value: props.counts.resolved, detail: 'В списке заявок' }
])
</script>
<template><div class="stats-grid"><UiCard v-for="stat in stats" :key="stat.title" class="stat"><p class="caption muted">{{ stat.title }}</p><strong>{{ stat.value }}</strong><p class="caption muted">{{ stat.detail }}</p></UiCard></div></template>
