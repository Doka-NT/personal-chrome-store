import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Check,
  Download,
  ExternalLink,
  GitBranch,
  Globe2,
  Puzzle,
  Search,
  ShieldCheck,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes, useParams } from 'react-router-dom'
import { Badge } from './components/ui/badge'
import { Button } from './components/ui/button'
import { extensions } from './data/extensions'
import type { ExtensionItem } from './data/extensions.schema'
import {
  detectInitialLocale,
  localeLabels,
  locales,
  pickLocalized,
  t,
  type Locale,
} from './i18n'
import { cn, publicAsset } from './lib/utils'

const installStepIcons = [Download, Puzzle, Box, Check]

function App() {
  const [locale, setLocale] = useState<Locale>(detectInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    window.localStorage.setItem('pcs-locale', locale)
  }, [locale])

  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--ink)]">
      <Header locale={locale} onLocaleChange={setLocale} />
      <main>
        <Routes>
          <Route path="/" element={<CatalogPage locale={locale} />} />
          <Route path="/extension/:slug" element={<DetailPage locale={locale} />} />
          <Route path="*" element={<NotFoundPage locale={locale} />} />
        </Routes>
      </main>
    </div>
  )
}

function Header({
  locale,
  onLocaleChange,
}: {
  locale: Locale
  onLocaleChange: (locale: Locale) => void
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-white/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link className="group flex min-w-0 items-center gap-3" to="/" aria-label={t(locale, 'navHome')}>
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[var(--line-strong)] bg-[var(--ink)] text-white shadow-sm transition-colors duration-200 group-hover:border-[var(--accent)]">
            <Puzzle className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-[var(--ink)]">
              Personal Chrome Store
            </span>
            <span className="block truncate text-xs text-[var(--muted)]">
              {t(locale, 'navSubtitle')}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Globe2 className="hidden size-4 text-[var(--muted)] sm:block" aria-hidden="true" />
          <div className="flex rounded-lg border border-[var(--line)] bg-[var(--soft)] p-1">
            {locales.map((item) => (
              <button
                key={item}
                type="button"
                className={cn(
                  'h-8 rounded-md px-2.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]',
                  locale === item
                    ? 'bg-white text-[var(--ink)] shadow-sm'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]',
                )}
                aria-pressed={locale === item}
                onClick={() => onLocaleChange(item)}
              >
                {localeLabels[item]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}

function CatalogPage({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState('')
  const normalizedQuery = normalizeSearch(query)

  const filteredExtensions = useMemo(() => {
    if (!normalizedQuery) {
      return extensions
    }

    return extensions.filter((extension) => {
      const searchable = [
        pickLocalized(extension.name, locale),
        pickLocalized(extension.summary, locale),
        pickLocalized(extension.description, locale),
        extension.repoUrl,
      ]
        .join(' ')
        .toLowerCase()

      return searchable.includes(normalizedQuery)
    })
  }, [locale, normalizedQuery])

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
        <div className="max-w-3xl">
          <Badge variant="outline" className="mb-4">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            {t(locale, 'heroBadge')}
          </Badge>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] text-[var(--ink)] sm:text-5xl">
            {t(locale, 'heroTitle')}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            {t(locale, 'heroCopy')}
          </p>
        </div>

        <div className="rounded-lg border border-[var(--line)] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-3xl font-semibold text-[var(--ink)]">{extensions.length}</p>
              <p className="text-sm text-[var(--muted)]">{t(locale, 'extensionsAvailable')}</p>
            </div>
            <div className="grid size-12 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
              <Puzzle className="size-6" aria-hidden="true" />
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{t(locale, 'sampleNotice')}</p>
        </div>
      </section>

      <section className="mt-10">
        <label className="sr-only" htmlFor="catalog-search">
          {t(locale, 'searchLabel')}
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[var(--muted)]"
            aria-hidden="true"
          />
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t(locale, 'searchPlaceholder')}
            className="h-14 w-full rounded-lg border border-[var(--line)] bg-white pl-12 pr-4 text-base text-[var(--ink)] shadow-sm outline-none transition focus:border-[var(--focus)] focus:ring-4 focus:ring-[var(--focus-soft)]"
          />
        </div>
      </section>

      <section className="mt-6" aria-live="polite">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-sm text-[var(--muted)]">
            {t(locale, 'resultsCount').replace('{count}', String(filteredExtensions.length))}
          </p>
        </div>

        <AnimatePresence mode="popLayout">
          {filteredExtensions.length > 0 ? (
            <motion.div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" initial={false}>
              {filteredExtensions.map((extension) => (
                <ExtensionCard key={extension.slug} extension={extension} locale={locale} />
              ))}
            </motion.div>
          ) : (
            <EmptyState locale={locale} query={query} />
          )}
        </AnimatePresence>
      </section>
    </div>
  )
}

function ExtensionCard({
  extension,
  locale,
}: {
  extension: ExtensionItem
  locale: Locale
}) {
  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="group flex h-full flex-col rounded-lg border border-[var(--line)] bg-white p-4 shadow-sm transition duration-200 hover:border-[var(--line-strong)] hover:shadow-md"
    >
      <div className="flex items-start gap-4">
        <img
          src={publicAsset(extension.icon)}
          width="56"
          height="56"
          alt=""
          className="size-14 rounded-lg border border-[var(--line)] bg-[var(--soft)] object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="line-clamp-2 text-base font-semibold leading-6 text-[var(--ink)]">
              {pickLocalized(extension.name, locale)}
            </h2>
            {extension.isSample ? <Badge>{t(locale, 'demoBadge')}</Badge> : null}
          </div>
          <p className="mt-1 line-clamp-2 text-sm leading-6 text-[var(--muted)]">
            {pickLocalized(extension.summary, locale)}
          </p>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--soft)]">
        <img
          src={publicAsset(extension.screenshots[0])}
          alt={t(locale, 'screenshotAlt').replace('{name}', pickLocalized(extension.name, locale))}
          className="aspect-[16/10] w-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <Button asChild variant="secondary" size="sm">
          <a href={extension.repoUrl} target="_blank" rel="noreferrer">
            <GitBranch className="size-4" aria-hidden="true" />
            {t(locale, 'source')}
          </a>
        </Button>
        <Button asChild size="sm">
          <Link to={`/extension/${extension.slug}`}>
            {t(locale, 'details')}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </motion.article>
  )
}

function DetailPage({ locale }: { locale: Locale }) {
  const { slug } = useParams()
  const extension = extensions.find((item) => item.slug === slug)

  if (!extension) {
    return <NotFoundPage locale={locale} />
  }

  const title = pickLocalized(extension.name, locale)
  const installNotes = pickLocalized(extension.install.notes, locale)

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <Button asChild variant="ghost" size="sm" className="mb-6">
        <Link to="/">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t(locale, 'backToCatalog')}
        </Link>
      </Button>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <div className="flex items-start gap-4">
            <img
              src={publicAsset(extension.icon)}
              width="72"
              height="72"
              alt=""
              className="size-18 rounded-lg border border-[var(--line)] bg-[var(--soft)] object-cover"
            />
            <div className="min-w-0">
              <div className="mb-3 flex flex-wrap gap-2">
                {extension.isSample ? <Badge>{t(locale, 'demoBadge')}</Badge> : null}
                <Badge variant="outline">Chrome MV3</Badge>
              </div>
              <h1 className="text-4xl font-semibold leading-[1.08] text-[var(--ink)] sm:text-5xl">
                {title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
                {pickLocalized(extension.description, locale)}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4">
            {extension.screenshots.map((screenshot, index) => (
              <figure
                key={screenshot}
                className="overflow-hidden rounded-lg border border-[var(--line)] bg-white shadow-sm"
              >
                <img
                  src={publicAsset(screenshot)}
                  alt={t(locale, 'galleryAlt')
                    .replace('{name}', title)
                    .replace('{index}', String(index + 1))}
                  className="aspect-[16/10] w-full object-cover"
                />
              </figure>
            ))}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg border border-[var(--line)] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-[var(--ink)]">{t(locale, 'installTitle')}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{installNotes}</p>

            <div className="mt-5 grid gap-3">
              {t(locale, 'installSteps').map((step, index) => {
                const StepIcon = installStepIcons[index] ?? Check
                return (
                  <div key={step} className="flex gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--soft)] text-[var(--accent)]">
                      <StepIcon className="size-4" aria-hidden="true" />
                    </span>
                    <p className="pt-1 text-sm leading-6 text-[var(--ink-soft)]">{step}</p>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 grid gap-2">
              <Button asChild>
                <a href={extension.releaseUrl ?? extension.downloadUrl} target="_blank" rel="noreferrer">
                  <Download className="size-4" aria-hidden="true" />
                  {t(locale, 'downloadRelease')}
                </a>
              </Button>
              <Button asChild variant="secondary">
                <a href={extension.repoUrl} target="_blank" rel="noreferrer">
                  <GitBranch className="size-4" aria-hidden="true" />
                  {t(locale, 'sourceRepository')}
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </aside>
      </section>
    </div>
  )
}

function EmptyState({ locale, query }: { locale: Locale; query: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="rounded-lg border border-dashed border-[var(--line-strong)] bg-white p-8 text-center"
    >
      <Search className="mx-auto size-8 text-[var(--muted)]" aria-hidden="true" />
      <h2 className="mt-4 text-xl font-semibold text-[var(--ink)]">{t(locale, 'emptyTitle')}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--muted)]">
        {t(locale, 'emptyCopy').replace('{query}', query)}
      </p>
    </motion.div>
  )
}

function NotFoundPage({ locale }: { locale: Locale }) {
  return (
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-3xl place-items-center px-4 py-16 text-center sm:px-6">
      <div>
        <Badge variant="outline">404</Badge>
        <h1 className="mt-4 text-3xl font-semibold text-[var(--ink)]">{t(locale, 'notFoundTitle')}</h1>
        <p className="mt-3 text-base leading-7 text-[var(--muted)]">{t(locale, 'notFoundCopy')}</p>
        <Button asChild className="mt-6">
          <Link to="/">
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t(locale, 'backToCatalog')}
          </Link>
        </Button>
      </div>
    </div>
  )
}

function normalizeSearch(value: string) {
  return value.trim().toLowerCase()
}

export default App
