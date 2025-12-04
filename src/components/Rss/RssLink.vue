<template>
  <div class="flex gap-2 items-center mb-2">
    <span class="grow">{{ url }}</span>
    <button class="btn btn-error" @click="$emit('delete-url', url)">X</button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ url: string }>()
defineEmits<{
  (e: 'delete-url', payload: string): void
}>()
</script>
