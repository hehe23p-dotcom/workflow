<script setup lang="ts">
const { app: { baseURL } } = useRuntimeConfig()
const { profile } = useWorkflow()
const route = useRoute()
const menuOpen = ref(false), notifications = ref(false)
const menuButton = ref<HTMLButtonElement>()
const initials = computed(() => profile.value.name.split(' ').filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase())
watch(() => route.fullPath, () => { menuOpen.value = false })
function closeMenu() { menuOpen.value = false; menuButton.value?.focus() }
</script>
<template>
  <header class="app-header container">
    <NuxtLink class="app-brand" to="/">WorkFlow</NuxtLink>
    <nav class="desktop-nav" aria-label="Основная навигация"><NuxtLink to="/dashboard">Обзор</NuxtLink><NuxtLink to="/requests">Заявки</NuxtLink></nav>
    <button class="icon-button" aria-label="Уведомления" @click="notifications = true"><img :src="baseURL + 'assets/imgOctagonIconBell.svg'" width="20" height="20" alt=""></button>
    <NuxtLink to="/profile" class="avatar" aria-label="Открыть профиль">{{ initials }}</NuxtLink><span class="role caption muted">Оператор</span>
    <button ref="menuButton" class="icon-button mobile-menu-button" aria-label="Меню" :aria-expanded="menuOpen" aria-controls="mobile-navigation" @click="menuOpen = !menuOpen"><img :src="baseURL + 'assets/imgOctagonIconMenu.svg'" width="20" height="20" alt=""></button>
    <nav v-if="menuOpen" id="mobile-navigation" class="mobile-navigation card" aria-label="Мобильная навигация" @keydown.esc="closeMenu"><NuxtLink to="/dashboard">Обзор</NuxtLink><NuxtLink to="/requests">Заявки</NuxtLink><NuxtLink to="/profile">Профиль</NuxtLink><NuxtLink to="/">Главная</NuxtLink></nav>
  </header>
  <UiModal v-model="notifications" title="Уведомления"><p class="muted">Новых уведомлений нет. Изменения по обращениям доступны в истории каждой заявки.</p><UiButton variant="secondary" @click="notifications = false">Понятно</UiButton></UiModal>
</template>

