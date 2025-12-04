import { NewsItem } from './NewsItem'

export async function getRssXmlString(targetUrl: string): Promise<string> {
  return fetch(`http://localhost:3003/?url=${targetUrl}`).then((res) => res.text())
}

export function parseRssXmlString(xmlString: string): HTMLElement {
  const parser = new DOMParser()
  return parser.parseFromString(xmlString, 'text/xml').documentElement
}

export function getNews(doc: HTMLElement): NewsItem[] {
  const xmlItems = doc.querySelectorAll('item')
  const newsItems = []

  for (const item of xmlItems) {
    const guid = item.querySelector('guid')?.textContent || Math.random().toString()
    const title = item.querySelector('title')?.textContent
    const descr = item.querySelector('description')?.textContent

    if (title && guid) {
      newsItems.push(new NewsItem(guid, title, descr))
    }
  }

  return newsItems
}

export async function getRssNewsByUrl(targetUrl: string): Promise<NewsItem[]> {
  const xmlStr = await getRssXmlString(targetUrl)
  const doc = parseRssXmlString(xmlStr)
  return getNews(doc)
}
