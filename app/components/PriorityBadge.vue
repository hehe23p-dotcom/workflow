<script setup lang="ts">
const { app: { baseURL } } = useRuntimeConfig()
import type { Priority } from '~/types/request'
import { priorities } from '~/utils/requests'
defineProps<{ priority: Priority }>()
const icons = { high: 'imgIcon', critical: 'imgIcon1', normal: 'imgIcon2', low: 'imgIcon3' }
</script>
<template><span class="priority" :class="`priority--${priority}`"><img :src="`${baseURL}assets/${icons[priority]}.svg`" alt="" width="16" height="16">{{ priorities[priority] }}</span></template>

