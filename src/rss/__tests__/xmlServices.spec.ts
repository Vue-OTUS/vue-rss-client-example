import { describe, expect } from 'vitest'
import { getNews, parseRssXmlString } from '../xmlServices'
import { it } from 'vitest'

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
    <channel>
        <title>"Ведомости". Ежедневная деловая газета</title>
        <link>https://www.vedomosti.ru</link>
        <description>"Ведомости". Новости, 04.12.2025</description>
        <image>
            <url>https://cdn.vdmsti.ru/assets/rss_logo.gif</url>
            <title>"Ведомости". Ежедневная деловая газета</title>
            <link>https://www.vedomosti.ru</link>
        </image>
        <item>
            <title>Путин поручил рассмотреть возможность введения вывозных пошлин на рыбу</title>
            <link>https://www.vedomosti.ru/business/news/2025/12/04/1160660-putin-poruchil</link>
            <guid>https://www.vedomosti.ru/business/news/2025/12/04/1160660-putin-poruchil</guid>
            <pdalink>https://www.vedomosti.ru/business/news/2025/12/04/1160660-putin-poruchil</pdalink>
            <author>Ведомости</author>
            <category>Бизнес / Агропром</category>
            <enclosure url="https://cdn.vdmsti.ru/image/2025/9e/152vfj/normal-1h8m.png" type="image/jpeg"/>
            <pubDate>Thu, 04 Dec 2025 19:25:08 +0300</pubDate>
        </item>
         <item>
            <title>США продлили лицензию на операции с АЗС «Лукойла» до конца апреля</title>
            <link>https://www.vedomosti.ru/business/news/2025/12/04/1160648-prodlili-litsenziyu-lukoila</link>
            <guid>https://www.vedomosti.ru/business/news/2025/12/04/1160648-prodlili-litsenziyu-lukoila</guid>
            <pdalink>https://www.vedomosti.ru/business/news/2025/12/04/1160648-prodlili-litsenziyu-lukoila</pdalink>
            <author>Ведомости</author>
            <category>Бизнес / ТЭК</category>
            <enclosure url="https://cdn.vdmsti.ru/image/2025/9e/13wuv6/normal-1fq6.png" type="image/jpeg"/>
            <pubDate>Thu, 04 Dec 2025 18:40:22 +0300</pubDate>
        </item>
    </channel>
</rss>
`

describe('RSS XML Services', () => {
  describe('getNews', () => {
    it('show return correct title', () => {
      const doc = parseRssXmlString(xml)
      const newsItems = getNews(doc)

      expect(newsItems[0]?.title).toBe(
        'Путин поручил рассмотреть возможность введения вывозных пошлин на рыбу',
      )
    })
  })
})
