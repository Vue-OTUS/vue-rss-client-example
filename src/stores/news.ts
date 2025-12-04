import type { NewsItem } from '@/rss/NewsItem'
import { getRssNewsByUrl } from '@/rss/xmlServices'
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useNewsStore = defineStore('news', () => {
  const newsItems = ref<NewsItem[]>([])
  const rssUrls = ref(['https://www.vedomosti.ru/rss/rubric/business.xml'])
  const updatedAt = ref(new Date())
  const refreshInterval = ref(2)

  let stopInterval: number | null = null

  startInverval()
  function startInverval() {
    stopInterval = setInterval(() => {
      loadItems()
    }, refreshInterval.value * 1000)
  }

  watch(refreshInterval, () => {
    if (stopInterval) {
      clearInterval(stopInterval)
    }
    startInverval()
  })

  async function loadItems() {
    newsItems.value = []
    rssUrls.value.forEach((url: string) =>
      getRssNewsByUrl(url).then((items) => newsItems.value.push(...items.slice(0, 4))),
    )
  }

  function addRssUrl(url: string) {
    if (url.length > 0 && !rssUrls.value.includes(url)) {
      rssUrls.value.push(url)
    }
  }

  function deleteRssUrl(url: string) {
    rssUrls.value = rssUrls.value.filter((u) => u != url)
  }

  watch(
    rssUrls,
    () => {
      loadItems()
    },
    { deep: true },
  )

  watch(
    newsItems,
    () => {
      updatedAt.value = new Date()
    },
    { deep: true },
  )

  return { newsItems, rssUrls, loadItems, addRssUrl, deleteRssUrl, updatedAt, refreshInterval }
})
