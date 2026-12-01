<script setup lang="ts">
defineProps<{ title: string }>()
const open = defineModel<boolean>({ default: false })
const dialog = ref<HTMLDialogElement>()
const titleId = useId()
let previousFocus: HTMLElement | null = null
watch(open, async value => {
  await nextTick()
  if (value) { previousFocus = document.activeElement as HTMLElement; dialog.value?.showModal(); document.body.style.overflow = 'hidden' }
  else { dialog.value?.close(); document.body.style.overflow = ''; previousFocus?.focus() }
})
onUnmounted(() => { if (import.meta.client) document.body.style.overflow = '' })
function close() { open.value = false }
</script>
<template>
  <dialog ref="dialog" class="modal" :aria-labelledby="titleId" @cancel.prevent="close" @click="event => { if (event.target === dialog) close() }">
    <div class="modal-body"><div class="modal-heading"><h2 :id="titleId">{{ title }}</h2><button class="icon-button close-button" aria-label="Закрыть окно" @click="close">×</button></div><slot /></div>
  </dialog>
</template>
