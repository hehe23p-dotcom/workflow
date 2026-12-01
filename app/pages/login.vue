<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'Вход — WorkFlow' })
const email = ref(''), password = ref(''), loading = ref(false), registration = ref(false)
const { signedIn, profile } = useWorkflow()
async function login() {
  if (loading.value) return
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 350))
  profile.value.email = email.value.trim(); signedIn.value = true
  await navigateTo('/dashboard')
}
</script>
<template>
  <header class="login-header"><NuxtLink class="brand" to="/">WorkFlow</NuxtLink></header>
  <main id="main" class="login-main" tabindex="-1"><form class="card login-card" @submit.prevent="login"><h1>С возвращением</h1><p class="muted">Войдите для работы с заявками</p><UiField v-model="email" label="Электронная почта" type="email" placeholder="0000@mail.demo" autocomplete="email" required /><UiField v-model="password" label="Пароль" type="password" placeholder="••••••••••" autocomplete="current-password" minlength="4" required /><UiButton type="submit" :disabled="loading">{{ loading ? 'Входим…' : 'Войти' }}</UiButton><button type="button" class="text-button accent caption" @click="registration = true">Нет аккаунта? Зарегистрироваться</button></form></main>
  <UiModal v-model="registration" title="Демонстрационный вход"><p>На этом этапе регистрация не требуется. Введите любую корректную электронную почту и пароль длиной от 4 символов. Пароль не сохраняется.</p><UiButton @click="registration = false">Перейти ко входу</UiButton></UiModal>
</template>
