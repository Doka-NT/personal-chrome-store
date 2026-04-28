# Adding a New Extension

This storefront reads extension cards from `src/data/extensions.ts` and validates them with Zod during `npm run build`. Each extension can live in its own repository; this repository stores only storefront metadata and public visual assets.

## 1. Choose a Slug

Pick a stable lowercase slug. It becomes the public detail page URL:

```text
/extension/<slug>
```

Allowed format:

```text
lowercase letters, numbers, and hyphens
```

Good examples:

```text
reader-focus
tab-courier
form-vault
```

## 2. Add Assets

Create an asset folder:

```text
public/extensions/<slug>/
public/extensions/<slug>/screenshots/
```

Required files:

```text
public/extensions/<slug>/icon.svg
public/extensions/<slug>/screenshots/<name>.svg
```

Supported asset formats:

```text
svg, png, jpg, jpeg, webp
```

Catalog paths must start with `/extensions/`, not `public/`:

```ts
icon: '/extensions/<slug>/icon.svg',
screenshots: ['/extensions/<slug>/screenshots/overview.svg'],
```

At least one screenshot is required.

## 3. Add the Catalog Object

Open `src/data/extensions.ts` and add a new object to the `catalog` array.

Minimal example:

```ts
{
  slug: 'my-extension',
  name: {
    ru: 'My Extension',
    en: 'My Extension',
    'zh-CN': 'My Extension',
  },
  summary: {
    ru: 'Короткое описание для карточки.',
    en: 'Short card description.',
    'zh-CN': '卡片中的简短描述。',
  },
  description: {
    ru: 'Более подробное описание для страницы расширения.',
    en: 'A longer description for the extension detail page.',
    'zh-CN': '扩展详情页中的较长描述。',
  },
  repoUrl: 'https://github.com/<owner>/<repo>',
  releaseUrl: 'https://github.com/<owner>/<repo>/releases/latest',
  icon: '/extensions/my-extension/icon.svg',
  screenshots: ['/extensions/my-extension/screenshots/overview.svg'],
  install: {
    type: 'developerMode',
    notes: {
      ru: 'Скачай release, распакуй build-папку и загрузи ее через Load unpacked.',
      en: 'Download the release, unpack the build folder, and load it with Load unpacked.',
      'zh-CN': '下载 release，解压 build 文件夹，然后通过 Load unpacked 加载。',
    },
  },
  tags: ['productivity'],
  version: '0.1.0',
  updatedAt: '2026-04-28',
}
```

## 4. Required Fields

Every extension must include:

- `slug`
- `name`
- `summary`
- `description`
- `repoUrl`
- `releaseUrl` or `downloadUrl`
- `icon`
- `screenshots`
- `install.type`
- `install.notes`

Localized text must always include `ru`. Other languages are optional, and the UI falls back to Russian when a translation is missing.

Supported UI locales:

```text
ru
en
zh-CN
```

## 5. Optional Fields

You can also add:

- `tags`: internal metadata; currently not shown as filters.
- `version`: visible future-ready metadata.
- `updatedAt`: ISO date in `YYYY-MM-DD` format.
- `isSample`: use `true` only for demo cards.

For real public extensions, omit `isSample`.

## 6. Check the Result

Run:

```bash
npm run lint
npm run build
```

The build will fail if required fields are missing or asset paths do not match the expected `/extensions/...` format.

Then open:

```bash
npm run dev
```

Check:

- The extension appears on the home page.
- Search finds it by name, description, or GitHub URL.
- `/extension/<slug>` opens the detail page.
- Icon and screenshots load correctly under `/personal-chrome-store/`.
- Language switching still shows sensible text.
