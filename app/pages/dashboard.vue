<script setup lang="ts">
useHead({ title: 'Обзор — WorkFlow' })
const { data, items, pending, error, refresh, references } = useRequests({}, 'requests-dashboard')
const latest = computed(() => items.value.slice(0, 3))
</script>

<template>
  <div class="page-stack">
    <h1>Обзор</h1>
    <p class="muted">Обзор работы поддержки</p>
    <StatsGrid v-if="data" :counts="data.stats" />
    <h2>Последние заявки</h2>
    <NuxtLink class="button button--primary" to="/requests">Все заявки</NuxtLink>
    <p v-if="pending || references.pending.value" role="status">Загружаем заявки…</p>
    <UiCard v-else-if="error || references.error.value" class="list-state">
      <p role="alert">Не удалось загрузить заявки.</p>
      <UiButton @click="() => { refresh(); references.refresh() }">Повторить загрузку</UiButton>
    </UiCard>
    <RequestList v-else :requests="latest" />
  </div>
</template>
