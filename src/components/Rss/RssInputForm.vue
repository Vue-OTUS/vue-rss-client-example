<template>
  <div class="max-w-md">
    <div class="flex mb-4">
      <input
        type="text"
        class="input input-primary mr-4"
        v-model="rssUrl"
        @keyup.enter="addRssUrl"
      />
      <button class="btn btn-neutral" @click="addRssUrl">Add</button>
    </div>
    <div>
      <input type="number" min="1" class="input" v-model.number="store.refreshInterval" />
    </div>
    <div class="">
      <RssLink @delete-url="deleteUrl" v-for="url in store.rssUrls" :key="url" :url="url"></RssLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useNewsStore } from '@/stores/news'
import { ref } from 'vue'
import RssLink from './RssLink.vue'

const rssUrl = ref('')
const store = useNewsStore()

function addRssUrl() {
  store.addRssUrl(rssUrl.value)
  rssUrl.value = ''
}

function deleteUrl(url: string) {
  store.deleteRssUrl(url)
}
</script>
