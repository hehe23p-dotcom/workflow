<script setup lang="ts">
import { priorityOptions } from '~/utils/requests'
import type { ApiReference, ApiRequest, CreateRequestInput, Priority } from '#shared/types/api'

const props = defineProps<{ customers: ApiReference[] }>()
const open = defineModel<boolean>({ default: false })
const { public: { apiBase } } = useRuntimeConfig()
const { profile } = useWorkflow()
const title = ref('')
const description = ref('')
const client = ref('')
const priority = ref('normal')
const submitting = ref(false)
const failure = ref('')
const options = computed(() => props.customers.map(({ id, name }) => ({ value: id, label: name })))

watch(open, value => {
  if (value) {
    client.value = props.customers[0]?.id ?? ''
    failure.value = ''
  }
})

async function submit() {
  if (!title.value.trim() || !description.value.trim() || !client.value || submitting.value) return
  submitting.value = true
  failure.value = ''
  const body: CreateRequestInput = {
    title: title.value, description: description.value, customerId: client.value,
    priority: priority.value as Priority, author: profile.value.name
  }
  try {
    const request = await $fetch<ApiRequest>('/api/requests', { baseURL: apiBase, method: 'POST', body })
    open.value = false
    title.value = ''
    description.value = ''
    await navigateTo('/requests/' + request.id)
  } catch {
    failure.value = 'Не удалось создать заявку. Попробуйте ещё раз.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <UiModal v-model="open" title="Создать заявку">
    <form class="stack" @submit.prevent="submit">
      <UiField v-model="title" label="Название заявки" placeholder="Кратко опишите проблему" required maxlength="140" />
      <UiField v-model="description" label="Описание проблемы" placeholder="Что произошло и какая помощь нужна?" multiline required maxlength="5000" />
      <UiField v-model="client" label="Клиент" :options="options" />
      <UiField v-model="priority" label="Приоритет" :options="priorityOptions" />
      <p v-if="failure" role="alert">{{ failure }}</p>
      <div class="actions">
        <UiButton type="submit" :disabled="!title.trim() || !description.trim() || !client || submitting">Создать заявку</UiButton>
        <UiButton variant="secondary" :disabled="submitting" @click="open = false">Отмена</UiButton>
      </div>
    </form>
  </UiModal>
</template>

