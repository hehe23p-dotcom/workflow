<script setup lang="ts">
const { notice } = useWorkflow()
let timeout: ReturnType<typeof setTimeout> | undefined
watch(notice, value => { clearTimeout(timeout); if (value) timeout = setTimeout(() => { notice.value = '' }, 5000) })
onUnmounted(() => clearTimeout(timeout))
</script>
<template>
  <NuxtRouteAnnouncer />
  <a class="skip-link" href="#main">Перейти к содержимому</a>
  <NuxtLayout><NuxtPage /></NuxtLayout>
  <div v-if="notice" class="toast" role="status">{{ notice }}<button aria-label="Закрыть уведомление" @click="notice = ''">×</button></div>
</template>
