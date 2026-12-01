<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'primary' | 'secondary' | 'ghost'; type?: 'button' | 'submit' | 'reset'; disabled?: boolean }>(), { variant: 'primary', type: 'button' })
</script>
<template><button :type="type" :disabled="disabled" class="button" :class="`button--${variant}`"><slot /></button></template>
