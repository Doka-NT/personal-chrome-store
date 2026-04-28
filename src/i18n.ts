import type { LocalizedText } from './data/extensions.schema'

export const locales = ['ru', 'en', 'zh-CN'] as const
export type Locale = (typeof locales)[number]

export const localeLabels: Record<Locale, string> = {
  ru: 'RU',
  en: 'EN',
  'zh-CN': '中文',
}

const defaultLocale: Locale = 'ru'

const messages = {
  ru: {
    navHome: 'На главную',
    navSubtitle: 'Публичная витрина расширений',
    heroBadge: 'Source-first catalog',
    heroTitle: 'Личная витрина Chrome-расширений без лишнего шума.',
    heroCopy:
      'Каталог показывает, что делает расширение, где лежит исходный код и как установить сборку через Developer Mode.',
    extensionsAvailable: 'расширения в демо-каталоге',
    sampleNotice:
      'Это демонстрационные карточки для проверки интерфейса. Замени их на реальные репозитории и assets перед публикацией.',
    searchLabel: 'Поиск расширений',
    searchPlaceholder: 'Поиск по названию, описанию или GitHub repo',
    resultsCount: 'Найдено: {count}',
    demoBadge: 'Demo',
    source: 'Source',
    details: 'Детали',
    screenshotAlt: 'Скриншот расширения {name}',
    galleryAlt: 'Скриншот {index} для {name}',
    emptyTitle: 'Ничего не найдено',
    emptyCopy: 'По запросу “{query}” нет совпадений. Попробуй другое название или часть repo URL.',
    backToCatalog: 'К каталогу',
    installTitle: 'Установка через Developer Mode',
    installSteps: [
      'Скачай zip из Releases или архив репозитория.',
      'Открой chrome://extensions и включи Developer mode.',
      'Распакуй архив и нажми Load unpacked.',
      'Выбери папку расширения и проверь, что оно появилось в списке.',
    ],
    downloadRelease: 'Скачать release',
    sourceRepository: 'Source repository',
    notFoundTitle: 'Расширение не найдено',
    notFoundCopy: 'Такой страницы нет в текущем каталоге. Возможно, slug изменился или карточку еще не добавили.',
  },
  en: {
    navHome: 'Home',
    navSubtitle: 'Public extension catalog',
    heroBadge: 'Source-first catalog',
    heroTitle: 'A personal Chrome extension store without the noise.',
    heroCopy:
      'The catalog explains what each extension does, where the source lives, and how to install a build through Developer Mode.',
    extensionsAvailable: 'extensions in the demo catalog',
    sampleNotice:
      'These are sample cards for validating the interface. Replace them with real repositories and assets before publishing.',
    searchLabel: 'Search extensions',
    searchPlaceholder: 'Search by name, description, or GitHub repo',
    resultsCount: 'Results: {count}',
    demoBadge: 'Demo',
    source: 'Source',
    details: 'Details',
    screenshotAlt: 'Screenshot for {name}',
    galleryAlt: 'Screenshot {index} for {name}',
    emptyTitle: 'No matches',
    emptyCopy: 'Nothing matches “{query}”. Try another name or a piece of the repo URL.',
    backToCatalog: 'Back to catalog',
    installTitle: 'Install with Developer Mode',
    installSteps: [
      'Download a zip from Releases or the repository archive.',
      'Open chrome://extensions and enable Developer mode.',
      'Unpack the archive and click Load unpacked.',
      'Choose the extension folder and confirm that it appears in the list.',
    ],
    downloadRelease: 'Download release',
    sourceRepository: 'Source repository',
    notFoundTitle: 'Extension not found',
    notFoundCopy: 'This page is not in the current catalog. The slug may have changed or the card is not added yet.',
  },
  'zh-CN': {
    navHome: '首页',
    navSubtitle: '公开扩展目录',
    heroBadge: 'Source-first catalog',
    heroTitle: '一个清爽的个人 Chrome 扩展商店。',
    heroCopy:
      '目录会说明每个扩展的用途、源码位置，以及如何通过开发者模式安装构建版本。',
    extensionsAvailable: '个演示扩展',
    sampleNotice:
      '这些是用于验证界面的演示卡片。发布前请替换为真实仓库和资源文件。',
    searchLabel: '搜索扩展',
    searchPlaceholder: '按名称、描述或 GitHub 仓库搜索',
    resultsCount: '结果：{count}',
    demoBadge: 'Demo',
    source: '源码',
    details: '详情',
    screenshotAlt: '{name} 的截图',
    galleryAlt: '{name} 的截图 {index}',
    emptyTitle: '没有匹配结果',
    emptyCopy: '没有找到与“{query}”匹配的内容。可以尝试其他名称或仓库 URL 片段。',
    backToCatalog: '返回目录',
    installTitle: '通过开发者模式安装',
    installSteps: [
      '从 Releases 下载 zip，或下载仓库压缩包。',
      '打开 chrome://extensions 并启用 Developer mode。',
      '解压压缩包，然后点击 Load unpacked。',
      '选择扩展文件夹，并确认它出现在列表中。',
    ],
    downloadRelease: '下载 release',
    sourceRepository: '源码仓库',
    notFoundTitle: '未找到扩展',
    notFoundCopy: '当前目录中没有这个页面。slug 可能已更改，或者还没有添加该卡片。',
  },
} as const

export function t<L extends Locale, K extends keyof (typeof messages)[L]>(
  locale: L,
  key: K,
): (typeof messages)[L][K] {
  return messages[locale][key]
}

export function pickLocalized(value: LocalizedText, locale: Locale) {
  return value[locale] ?? value[defaultLocale]
}

export function detectInitialLocale(): Locale {
  const savedLocale = window.localStorage.getItem('pcs-locale')
  if (isLocale(savedLocale)) {
    return savedLocale
  }

  const browserLocale = window.navigator.language
  if (browserLocale.startsWith('zh')) {
    return 'zh-CN'
  }

  const shortLocale = browserLocale.split('-')[0]
  if (isLocale(shortLocale)) {
    return shortLocale
  }

  return defaultLocale
}

function isLocale(value: string | null | undefined): value is Locale {
  return locales.includes(value as Locale)
}
