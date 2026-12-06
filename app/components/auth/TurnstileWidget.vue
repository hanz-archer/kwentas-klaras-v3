<template>
  <div class="w-full">
    <div ref="containerRef" class="cf-turnstile w-full min-h-[65px]" />
  </div>
</template>

<script setup lang="ts">
import { useTurnstile } from '~/composables/auth/useTurnstile'

const props = defineProps<{
  action: string
}>()

const emit = defineEmits<{
  'update:token': [value: string]
}>()

const { containerRef, token, reset, getToken } = useTurnstile(props.action)

watch(
  token,
  (value) => {
    emit('update:token', value)
  },
  { immediate: true }
)

defineExpose({
  reset,
  getToken,
  token,
})
</script>
