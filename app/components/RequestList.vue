<script setup lang="ts">
import type { SupportRequest } from '~/types/request'
import type { LocationQueryRaw } from 'vue-router'
defineProps<{ requests: SupportRequest[]; linkQuery?: LocationQueryRaw }>()
const { profile } = useWorkflow()
</script>
<template>
  <div class="request-list" :class="{ compact: profile.density === 'compact' }" role="table" aria-label="Список заявок">
    <div class="request-table-head" role="row"><span v-for="label in ['Номер', 'Заявка', 'Клиент', 'Исполнитель', 'Статус', 'Приоритет']" :key="label" role="columnheader">{{ label }}</span></div>
    <div v-for="request in requests" :key="request.id" class="request-row" role="row">
      <span class="request-id caption muted" role="cell">#{{ request.id }}</span>
      <span class="request-title" role="cell"><NuxtLink :to="{ path: `/requests/${request.id}`, query: linkQuery }">{{ request.title }}</NuxtLink></span>
      <span class="request-client caption" role="cell">{{ request.client }}</span>
      <span class="request-assignee caption" role="cell">{{ request.assignee || 'Не назначен' }}</span>
      <span class="request-status" role="cell"><StatusBadge :status="request.status" /></span>
      <span class="request-priority" role="cell"><PriorityBadge :priority="request.priority" /></span>
    </div>
  </div>
</template>
