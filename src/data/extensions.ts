import { extensionsSchema, type ExtensionItem } from './extensions.schema'

const catalog = [
  {
    slug: 'rover-ai',
    name: {
      ru: 'Rover AI',
      en: 'Rover AI',
      'zh-CN': 'Rover AI',
    },
    summary: {
      ru: 'AI-агент для автоматизации браузера: сценарии, группы и рутинные проверки в side panel.',
      en: 'An AI browser automation agent for scenarios, grouped runs, and routine checks from the side panel.',
      'zh-CN': '浏览器 AI 自动化代理，可在侧边栏运行场景、分组任务和常规检查。',
    },
    description: {
      ru: 'Chrome-расширение на Manifest V3 для запуска сценариев на естественном языке. Rover AI хранит сценарии, группы, провайдеры и отчеты локально, работает с OpenAI-compatible API и выполняет действия на активных вкладках.',
      en: 'A Manifest V3 Chrome extension for running natural-language browser scenarios. Rover AI keeps scenarios, groups, providers, and reports locally, works with OpenAI-compatible APIs, and executes actions on active tabs.',
      'zh-CN': '一个用于运行自然语言浏览器场景的 Manifest V3 Chrome 扩展。Rover AI 在本地保存场景、分组、提供商和报告，支持 OpenAI-compatible API，并在活动标签页执行操作。',
    },
    repoUrl: 'https://github.com/Doka-NT/chrome-pilot',
    releaseUrl: 'https://github.com/Doka-NT/chrome-pilot/releases/latest',
    icon: '/extensions/rover-ai/icon.png',
    screenshots: ['/extensions/rover-ai/screenshots/overview.png'],
    install: {
      type: 'developerMode',
      notes: {
        ru: 'Скачай latest release, распакуй архив и загрузи папку расширения через Load unpacked. После установки добавь API-провайдера в настройках и открой side panel.',
        en: 'Download the latest release, unpack the archive, and load the extension folder with Load unpacked. After installing, add an API provider in Settings and open the side panel.',
        'zh-CN': '下载 latest release，解压压缩包，然后通过 Load unpacked 加载扩展文件夹。安装后在 Settings 中添加 API 提供商并打开侧边栏。',
      },
    },
    tags: ['automation', 'ai', 'testing'],
    version: '1.0.0',
    updatedAt: '2026-04-28',
  },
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
] satisfies ExtensionItem[]

export const extensions = extensionsSchema.parse(catalog)
