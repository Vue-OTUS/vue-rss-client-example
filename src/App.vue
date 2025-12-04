<script setup lang="ts">
import NewsItem from './components/NewsItem.vue'
import AppPage from './layouts/AppPage.vue'
import { useNewsStore } from './stores/news'
import RssInputForm from './components/Rss/RssInputForm.vue'

const store = useNewsStore()
store.loadItems()
</script>

<template>
  <AppPage>
    <h1 class="text-4xl mb-4 text-center">RSS Viewer {{ store.updatedAt.toISOString() }}</h1>
    <RssInputForm></RssInputForm>
    <h3 class="text-4xl mb-4 text-center">News</h3>
    <NewsItem
      v-for="newsItem in store.newsItems"
      :newsItem="newsItem"
      :key="newsItem.id"
    ></NewsItem>
  </AppPage>
</template>

<style scoped></style>
