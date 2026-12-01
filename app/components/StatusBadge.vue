<script setup lang="ts">
const { app: { baseURL } } = useRuntimeConfig()
import type { RequestStatus } from '~/types/request'
import { statuses } from '~/utils/requests'
defineProps<{ status: RequestStatus }>()
const icons = { new: 'imgDot', assigned: 'imgDot1', waiting: 'imgDot2', 'in-progress': 'imgDot3', resolved: 'imgDot4', closed: 'imgDot5' }
</script>
<template><span class="status" :class="`status--${status}`"><img :src="`${baseURL}assets/${icons[status]}.svg`" alt="" width="6" height="6">{{ statuses[status] }}</span></template>

