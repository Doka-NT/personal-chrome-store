import { extensionsSchema, type ExtensionItem } from './extensions.schema'

const catalog = [
  {
    slug: 'openrouter-balance',
    name: {
      ru: 'OpenRouter Balance Badge',
      en: 'OpenRouter Balance Badge',
      'zh-CN': 'OpenRouter Balance Badge',
    },
    summary: {
      ru: 'Показывает текущий баланс OpenRouter прямо на badge иконки расширения.',
      en: 'Shows your current OpenRouter balance directly on the extension icon badge.',
      'zh-CN': '直接在扩展图标徽章上显示当前 OpenRouter 余额。',
    },
    description: {
      ru: 'Расширение для Chrome на Manifest V3: хранит management key локально, обновляет баланс по таймеру, показывает точное значение, время последнего обновления и ошибки на странице настроек.',
      en: 'A Manifest V3 Chrome extension that stores the management key locally, refreshes the balance on a timer, and shows the exact value, last update time, and errors on the options page.',
      'zh-CN': '一个 Manifest V3 Chrome 扩展：在本地保存 management key，按定时器刷新余额，并在设置页显示精确数值、上次更新时间和错误信息。',
    },
    repoUrl: 'https://github.com/Doka-NT/chrome-openrouter-balance',
    releaseUrl: 'https://github.com/Doka-NT/chrome-openrouter-balance/releases/latest',
    icon: '/extensions/openrouter-balance/icon.png',
    screenshots: ['/extensions/openrouter-balance/screenshots/overview.png'],
    install: {
      type: 'developerMode',
      notes: {
        ru: 'Скачай latest release, распакуй архив и загрузи папку расширения через Load unpacked. После установки открой Settings и вставь OpenRouter management key.',
        en: 'Download the latest release, unpack the archive, and load the extension folder with Load unpacked. After installing, open Settings and paste your OpenRouter management key.',
        'zh-CN': '下载 latest release，解压压缩包，然后通过 Load unpacked 加载扩展文件夹。安装后打开 Settings，并粘贴 OpenRouter management key。',
      },
    },
    tags: ['openrouter', 'finance', 'productivity'],
    version: '0.1.0',
    updatedAt: '2026-04-28',
  },
  {
    slug: 'reader-focus',
    name: {
      ru: 'Reader Focus',
      en: 'Reader Focus',
      'zh-CN': 'Reader Focus',
    },
    summary: {
      ru: 'Убирает визуальный шум со страниц и оставляет спокойный режим чтения.',
      en: 'Removes page clutter and leaves a calm reading workspace.',
      'zh-CN': '清理页面干扰，保留安静的阅读空间。',
    },
    description: {
      ru: 'Демонстрационное расширение для сценария “читать без отвлечений”: фиксированная ширина текста, мягкая палитра и быстрый toggle из тулбара.',
      en: 'A sample extension for distraction-free reading: fixed text width, a softer palette, and a quick toolbar toggle.',
      'zh-CN': '一个用于无干扰阅读的演示扩展：固定文本宽度、柔和配色，并提供工具栏快速开关。',
    },
    repoUrl: 'https://github.com/example/reader-focus',
    releaseUrl: 'https://github.com/example/reader-focus/releases/latest',
    icon: '/extensions/reader-focus/icon.svg',
    screenshots: [
      '/extensions/reader-focus/screenshots/overview.svg',
      '/extensions/reader-focus/screenshots/settings.svg',
    ],
    install: {
      type: 'developerMode',
      notes: {
        ru: 'Скачай latest release, распакуй папку dist и загрузи ее как unpacked extension.',
        en: 'Download the latest release, unpack the dist folder, and load it as an unpacked extension.',
        'zh-CN': '下载最新 release，解压 dist 文件夹，然后作为 unpacked extension 加载。',
      },
    },
    tags: ['reading', 'productivity'],
    version: '0.1.0',
    updatedAt: '2026-04-28',
    isSample: true,
  },
  {
    slug: 'tab-courier',
    name: {
      ru: 'Tab Courier',
      en: 'Tab Courier',
      'zh-CN': 'Tab Courier',
    },
    summary: {
      ru: 'Сохраняет наборы вкладок и быстро открывает их как рабочие маршруты.',
      en: 'Saves tab sets and reopens them as focused work routes.',
      'zh-CN': '保存标签页组合，并按工作流快速重新打开。',
    },
    description: {
      ru: 'Демо-карточка расширения для запуска контекстов: dev stack, research session или повторяющийся набор внутренних страниц.',
      en: 'A sample extension card for launching contexts: a dev stack, research session, or repeated set of internal pages.',
      'zh-CN': '一个用于启动上下文的演示扩展：开发环境、研究会话或重复使用的内部页面组合。',
    },
    repoUrl: 'https://github.com/example/tab-courier',
    releaseUrl: 'https://github.com/example/tab-courier/releases/latest',
    icon: '/extensions/tab-courier/icon.svg',
    screenshots: [
      '/extensions/tab-courier/screenshots/overview.svg',
      '/extensions/tab-courier/screenshots/route.svg',
    ],
    install: {
      type: 'developerMode',
      notes: {
        ru: 'Используй release archive, затем загрузи распакованную build-папку через chrome://extensions.',
        en: 'Use the release archive, then load the unpacked build folder from chrome://extensions.',
        'zh-CN': '使用 release 压缩包，然后在 chrome://extensions 中加载解压后的 build 文件夹。',
      },
    },
    tags: ['tabs', 'workflow'],
    version: '0.1.0',
    updatedAt: '2026-04-28',
    isSample: true,
  },
  {
    slug: 'form-vault',
    name: {
      ru: 'Form Vault',
      en: 'Form Vault',
      'zh-CN': 'Form Vault',
    },
    summary: {
      ru: 'Хранит локальные шаблоны ответов для повторяющихся форм и полей.',
      en: 'Keeps local response templates for repeated forms and fields.',
      'zh-CN': '为重复表单和字段保存本地回复模板。',
    },
    description: {
      ru: 'Демонстрационный пример для расширения с приватным локальным хранилищем, быстрым поиском сниппетов и вставкой в активное поле.',
      en: 'A sample for an extension with private local storage, quick snippet search, and insertion into the active field.',
      'zh-CN': '一个演示扩展：使用私有本地存储、快速搜索片段，并插入到当前字段。',
    },
    repoUrl: 'https://github.com/example/form-vault',
    releaseUrl: 'https://github.com/example/form-vault/releases/latest',
    icon: '/extensions/form-vault/icon.svg',
    screenshots: [
      '/extensions/form-vault/screenshots/overview.svg',
      '/extensions/form-vault/screenshots/snippets.svg',
    ],
    install: {
      type: 'developerMode',
      notes: {
        ru: 'После скачивания release проверь README расширения: демо предполагает локальное хранение без внешнего API.',
        en: 'After downloading the release, check the extension README: this demo assumes local storage without an external API.',
        'zh-CN': '下载 release 后请查看扩展 README：此演示假设使用本地存储，不依赖外部 API。',
      },
    },
    tags: ['forms', 'local-first'],
    version: '0.1.0',
    updatedAt: '2026-04-28',
    isSample: true,
  },
] satisfies ExtensionItem[]

export const extensions = extensionsSchema.parse(catalog)
