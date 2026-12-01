<script setup lang="ts">
import type { RequestFilters } from '~/types/request'
import { statusOptions, priorityOptions } from '~/utils/requests'

defineProps<{ reduced?: boolean }>()
const filters = defineModel<RequestFilters>({ required: true })
function update(field: keyof RequestFilters, value: string) {
  filters.value = { ...filters.value, [field]: value }
}
</script>

<template>
  <div class="filters" :class="{ 'filters--reduced': reduced }">
    <UiField :model-value="filters.search" label="Поиск" placeholder="Номер или название заявки" type="search" maxlength="140" @update:model-value="update('search', $event)" />
    <UiField :model-value="filters.status" label="Статус" :options="[{ value: '', label: 'Все статусы' }, ...statusOptions]" @update:model-value="update('status', $event)" />
    <UiField :model-value="filters.priority" label="Приоритет" :options="[{ value: '', label: 'Все приоритеты' }, ...priorityOptions]" @update:model-value="update('priority', $event)" />
    <UiField v-if="!reduced" :model-value="filters.assignment" label="Назначение" :options="[{ value: '', label: 'Все заявки' }, { value: 'unassigned', label: 'Не назначены' }, { value: 'mine', label: 'Назначены мне' }]" @update:model-value="update('assignment', $event)" />
    <UiField v-if="!reduced" :model-value="filters.sort" label="Сортировка" :options="[{ value: 'newest', label: 'Сначала новые' }, { value: 'oldest', label: 'Сначала старые' }, { value: 'priority', label: 'По приоритету' }]" @update:model-value="update('sort', $event)" />
  </div>
</template>
