<script setup lang="ts">
defineOptions({ inheritAttrs: false })
withDefaults(defineProps<{ label: string; type?: string; placeholder?: string; required?: boolean; options?: { value: string; label: string }[]; multiline?: boolean }>(), { type: 'text' })
const model = defineModel<string>({ default: '' })
const id = useId()
</script>
<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <div v-if="options" class="select-wrap"><select :id="id" v-model="model" :required="required" v-bind="$attrs"><option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option></select></div>
    <textarea v-else-if="multiline" :id="id" v-model="model" :placeholder="placeholder" :required="required" v-bind="$attrs" />
    <input v-else :id="id" v-model="model" :type="type" :placeholder="placeholder" :required="required" v-bind="$attrs">
  </div>
</template>
