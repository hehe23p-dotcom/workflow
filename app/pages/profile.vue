<script setup lang="ts">
useHead({ title: 'Профиль — WorkFlow' })
const { profile, signedIn, notice } = useWorkflow()
const name = ref(profile.value.name), email = ref(profile.value.email)
watch(profile, p => { name.value = p.name; email.value = p.email }, { deep: true })
const initials = computed(() => profile.value.name.split(' ').filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase())
function save() { if (!name.value.trim()) return; profile.value = { ...profile.value, name: name.value.trim(), email: email.value.trim() }; notice.value = 'Профиль сохранён' }
async function logout() { signedIn.value = false; await navigateTo('/login') }
</script>
<template><div class="page-stack"><h1>Профиль</h1><p class="muted">Ваши данные и настройки интерфейса</p><form class="card profile-form" @submit.prevent="save"><span class="avatar">{{ initials }}</span><UiField v-model="name" label="Имя" required autocomplete="name" maxlength="80" /><UiField v-model="email" label="Электронная почта" type="email" required autocomplete="email" /><p class="muted">Роль: оператор</p><UiButton type="submit" :disabled="!name.trim()">Сохранить изменения</UiButton></form><UiCard title="Настройки интерфейса" class="profile-form"><UiField v-model="profile.density" label="Плотность списка" :options="[{ value: 'comfortable', label: 'Комфортная' }, { value: 'compact', label: 'Компактная' }]" /></UiCard><UiButton variant="secondary" @click="logout">Выйти из аккаунта</UiButton></div></template>
