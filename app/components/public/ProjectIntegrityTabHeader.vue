<template>
  <div>
    <h3 :class="INTEGRITY_UI.SECTION_TITLE">{{ title }}</h3>
    <p v-if="intro" :class="INTEGRITY_UI.SECTION_INTRO">{{ intro }}</p>
  </div>
</template>

<script setup lang="ts">
import { INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'

defineProps<{
  title: string
  intro?: string
}>()
</script>
