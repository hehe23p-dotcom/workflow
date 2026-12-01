<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
</script>
<template><main id="main" class="error-page"><p class="error-code">{{ error.statusCode }}</p><h1>{{ error.statusCode === 404 ? 'Страница не найдена' : 'Что-то пошло не так' }}</h1><p class="muted">{{ error.statusCode === 404 ? 'Возможно, ссылка устарела или страница была перемещена.' : 'Попробуйте вернуться на главную страницу.' }}</p><button class="button button--primary" @click="clearError({ redirect: '/' })">На главную</button></main></template>
