<script setup lang="ts">
const { app: { baseURL } } = useRuntimeConfig()
definePageMeta({ layout: 'public' })
useHead({ title: 'WorkFlow — поддержка, в которой ничего не теряется' })
const menuOpen = ref(false), infoOpen = ref(false), infoTitle = ref('')
const info = computed(() => infoTitle.value === 'Статьи' ? 'Создайте заявку с понятным заголовком, опишите проблему и выберите приоритет. Назначьте исполнителя в карточке обращения, а затем отслеживайте работу в истории заявки.' : infoTitle.value === 'FAQ' ? 'Как начать? Нажмите «Начать работу» и войдите с любой корректной почтой и паролем от 4 символов. Как найти заявку? Используйте поиск, статус и приоритет на странице «Заявки». Изменения сохраняются в этом браузере.' : 'Откройте раздел «Заявки», выберите обращение и добавьте комментарий. Для нового вопроса воспользуйтесь кнопкой «Создать заявку».')
function showInfo(title: string) { infoTitle.value = title; infoOpen.value = true; menuOpen.value = false }
const features = [{ title: 'Все обращения рядом', text: 'Статусы, приоритеты и история общения.' }, { title: 'Понятная ответственность', text: 'У каждой заявки есть исполнитель.' }, { title: 'Контроль сроков', text: 'Сроки реакции и решения всегда видны.' }]
</script>
<template>
  <header class="public-header container"><NuxtLink to="/" class="brand">WorkFlow</NuxtLink><nav class="public-nav" aria-label="Навигация"><NuxtLink to="/">Главная</NuxtLink><button v-for="item in ['Статьи', 'Помощь', 'FAQ']" :key="item" class="text-button" @click="showInfo(item)">{{ item }}</button></nav><NuxtLink class="button button--secondary" to="/login">Войти</NuxtLink><button class="icon-button mobile-menu-button" aria-label="Меню" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen"><img :src="baseURL + 'assets/imgOctagonIconMenu.svg'" alt="" width="20" height="20"></button><nav v-if="menuOpen" class="mobile-navigation card" aria-label="Мобильная навигация" @keydown.esc="menuOpen = false"><button v-for="item in ['Статьи', 'Помощь', 'FAQ']" :key="item" class="text-button" @click="showInfo(item)">{{ item }}</button></nav></header>
  <main id="main" tabindex="-1">
    <section class="hero"><div class="container hero-inner"><div class="hero-main"><div class="hero-copy"><p class="eyebrow">ЗАЯВКИ · КОМАНДА · РЕЗУЛЬТАТ</p><h1>Поддержка, в которой <br>ничего не теряется</h1><p class="muted">От первого обращения до решения — управляйте заявками, назначайте исполнителей и держите сроки под контролем.</p><NuxtLink class="button button--primary" to="/login">Начать работу</NuxtLink></div><img class="hero-art" :src="baseURL + 'assets/imgOctagonStudentsRu.png'" alt="Бирюзово-фиолетовый знак Octagon" width="460" height="460"></div><div class="three-grid"><UiCard v-for="(step, index) in ['Создайте заявку', 'Назначьте исполнителя', 'Подтвердите решение']" :key="step" class="step"><h3>0{{ index + 1 }}&nbsp; {{ step }}</h3></UiCard></div></div></section>
    <section class="container features"><h2>Одна система для всей команды</h2><div class="three-grid"><UiCard v-for="feature in features" :key="feature.title"><h3>{{ feature.title }}</h3><p class="muted">{{ feature.text }}</p></UiCard></div></section>
  </main>
  <footer class="public-footer"><p>WorkFlow © 2026</p><button class="text-button accent" @click="showInfo('Помощь')">Помощь · FAQ</button></footer>
  <UiModal v-model="infoOpen" :title="infoTitle"><p>{{ info }}</p><UiButton @click="infoOpen = false">Понятно</UiButton></UiModal>
</template>


