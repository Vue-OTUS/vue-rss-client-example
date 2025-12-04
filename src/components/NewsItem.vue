<template>
  <div class="">
    <h3 class="text-xl mb-4">{{ newsItem.title }}</h3>
    <p v-if="newsItem.description">{{ newsItem.description }}</p>
  </div>
</template>

<script setup lang="ts">
import type { NewsItem } from '@/rss/NewsItem'

defineProps<{ newsItem: NewsItem }>()
</script>
