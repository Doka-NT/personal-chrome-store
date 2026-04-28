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
] satisfies ExtensionItem[]

export const extensions = extensionsSchema.parse(catalog)
