import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createInstance } from 'i18next'
import { I18nextProvider } from 'react-i18next'
import { MemoryRouter } from 'react-router-dom'
import { createServer } from 'vite'

const locales = ['en', 'zh', 'zh-TW', 'ja', 'ko', 'fr', 'es', 'pt']
const resources = Object.fromEntries(
  await Promise.all(
    locales.map(async lang => [
      lang,
      { translation: JSON.parse(await readFile(new URL(`../src/locales/${lang}.json`, import.meta.url), 'utf8')) },
    ]),
  ),
)

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
})
after(() => vite.close())

const { default: Explorer } = await vite.ssrLoadModule('/src/components/CapabilityExplorer.jsx')
const { SHOWCASE_INDUSTRIES, SHOWCASE_SCENARIOS } = await vite.ssrLoadModule('/src/data/showcaseScenarios.js')

const leaves = (value, path = '') =>
  value && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, child]) => leaves(child, `${path}.${key}`)).sort()
    : [path]

const escapeHtml = text =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;')

test('all eight locales have 100% key parity and zero untranslated English leaks in showcase copy', () => {
  const expected = leaves(resources.en.translation)
  const enExplorer = resources.en.translation.capabilityExplorer

  assert.doesNotMatch(
    JSON.stringify(enExplorer),
    /[\u2014\u2013;]/,
    'English showcase copy must contain zero em dashes, en dashes, or prose semicolons',
  )

  for (const lang of locales) {
    const copy = resources[lang].translation
    assert.deepEqual(leaves(copy), expected, `${lang} must match English schema with zero fallback`)
    const explorer = copy.capabilityExplorer
    assert.doesNotMatch(
      JSON.stringify(explorer),
      /[\u2014\u2013;\uFF1B]/,
      `${lang}: showcase copy must contain zero em dashes, en dashes, or prose semicolons`,
    )
    assert.equal(Object.keys(explorer.tasks).length, 6)

    const prompts = Object.values(explorer.tasks).map(task => task.prompt)
    assert.equal(new Set(prompts).size, 6, `${lang}: every industry must have a distinct prompt`)

    if (lang !== 'en') {
      assert.notEqual(explorer.title, enExplorer.title, `${lang}: title must be translated`)
      assert.notEqual(explorer.disclosure, enExplorer.disclosure, `${lang}: disclosure must be translated`)
      assert.notEqual(explorer.demoGate, enExplorer.demoGate, `${lang}: demoGate must be translated`)
      assert.notEqual(explorer.previewDrafts, enExplorer.previewDrafts, `${lang}: previewDrafts must be translated`)
      assert.notEqual(explorer.attachmentBadge, enExplorer.attachmentBadge, `${lang}: attachmentBadge must be translated`)
      assert.notEqual(explorer.attachmentMeta, enExplorer.attachmentMeta, `${lang}: attachmentMeta must be translated`)
      assert.notEqual(explorer.openAttachmentBtn, enExplorer.openAttachmentBtn, `${lang}: openAttachmentBtn must be translated`)
      assert.notEqual(explorer.updatedAttachmentBadge, enExplorer.updatedAttachmentBadge, `${lang}: updatedAttachmentBadge must be translated`)
      assert.notEqual(explorer.openUpdatedAttachmentBtn, enExplorer.openUpdatedAttachmentBtn, `${lang}: openUpdatedAttachmentBtn must be translated`)
      assert.notEqual(explorer.expandReportBtn, enExplorer.expandReportBtn, `${lang}: expandReportBtn must be translated`)
      assert.notEqual(explorer.modalGeneratedPill, enExplorer.modalGeneratedPill, `${lang}: modalGeneratedPill must be translated`)
      assert.notEqual(explorer.modalUpdatedPill, enExplorer.modalUpdatedPill, `${lang}: modalUpdatedPill must be translated`)
      assert.notEqual(explorer.closeModal, enExplorer.closeModal, `${lang}: closeModal must be translated`)
    }

    for (const industryKey of SHOWCASE_INDUSTRIES) {
      const task = explorer.tasks[industryKey]
      const enTask = enExplorer.tasks[industryKey]
      const scenario = SHOWCASE_SCENARIOS[industryKey]

      assert.ok(task, `${lang}: missing task ${industryKey}`)
      assert.ok(task.attachmentTitle?.trim(), `${lang}/${industryKey}: attachmentTitle missing`)
      assert.equal(task.kpis.length, 3, `${lang}/${industryKey}: must have 3 KPIs`)
      assert.equal(task.columns.length, 4, `${lang}/${industryKey}: must have 4 breakdown columns`)

      if (lang !== 'en') {
        assert.notEqual(task.prompt, enTask.prompt, `${lang}/${industryKey}: prompt must be translated`)
        assert.notEqual(task.attachmentTitle, enTask.attachmentTitle, `${lang}/${industryKey}: attachmentTitle must be translated`)
        assert.notEqual(task.headline, enTask.headline, `${lang}/${industryKey}: headline must be translated`)
        assert.notEqual(task.boundary, enTask.boundary, `${lang}/${industryKey}: boundary must be translated`)
      }

      for (const bar of scenario.bars) {
        assert.ok(task.bars[bar.id]?.label?.trim(), `${lang}/${industryKey}: bar ${bar.id} label missing`)
        assert.ok(task.bars[bar.id]?.value?.trim(), `${lang}/${industryKey}: bar ${bar.id} value missing`)
      }

      for (const row of scenario.rows) {
        assert.ok(task.rows[row.id]?.name?.trim(), `${lang}/${industryKey}: row ${row.id} name missing`)
        assert.ok(task.rows[row.id]?.detail?.trim(), `${lang}/${industryKey}: row ${row.id} detail missing`)
      }

      for (const fu of scenario.followups) {
        const fuCopy = task.followups[fu.id]
        assert.ok(fuCopy?.chip?.trim(), `${lang}/${industryKey}: followup ${fu.id} chip missing`)
        assert.ok(fuCopy?.drawerTitle?.trim(), `${lang}/${industryKey}: followup ${fu.id} drawerTitle missing`)
        assert.ok(Array.isArray(fuCopy?.items) && fuCopy.items.length >= 2, `${lang}/${industryKey}: followup ${fu.id} items missing`)
        if (lang !== 'en') {
          assert.notEqual(fuCopy.chip, enTask.followups[fu.id].chip, `${lang}/${industryKey}: followup ${fu.id} chip must be translated`)
        }
      }
    }
  }
})

test('canonical showcase fixtures reconcile mathematically and include one held item per industry', () => {
  assert.equal(SHOWCASE_INDUSTRIES.length, 6)

  // Legal reconciliation
  const legal = SHOWCASE_SCENARIOS.legal
  const legalHours = legal.rows.reduce((sum, r) => sum + r.hours, 0)
  const legalUsd = legal.rows.reduce((sum, r) => sum + r.amountUsd, 0)
  assert.equal(Number(legalHours.toFixed(1)), legal.totals.verifiedHours)
  assert.equal(legalUsd, legal.totals.verifiedUsd)

  // Accounting reconciliation
  const acc = SHOWCASE_SCENARIOS.accounting
  const accReady = acc.rows.filter(r => r.status === 'ready').reduce((sum, r) => sum + r.amountUsd, 0)
  const accHeld = acc.rows.filter(r => r.status === 'held').reduce((sum, r) => sum + r.amountUsd, 0)
  assert.equal(accReady, acc.totals.readyUsd)
  assert.equal(accHeld, acc.totals.heldUsd)
  assert.equal(accReady + accHeld, acc.totals.totalOverdueUsd)

  // Manufacturing reconciliation
  const mfg = SHOWCASE_SCENARIOS.manufacturing
  assert.equal(mfg.totals.onTrackOrders + mfg.totals.blockedOrders + mfg.totals.heldOrders, mfg.totals.totalOrders)
  const mfgActionable = mfg.rows.filter(r => r.status !== 'held').reduce((sum, r) => sum + r.amountUsd, 0)
  assert.equal(mfgActionable, mfg.totals.blockedUsd)
  assert.equal(mfg.rows.find(r => r.status === 'held').amountUsd, mfg.totals.heldUsd)

  // Real Estate reconciliation
  const re = SHOWCASE_SCENARIOS.realEstate
  assert.equal(re.totals.vendorNoise + re.totals.coordinatorLogged, re.totals.routineTotal)
  assert.equal(re.totals.routineTotal + re.totals.urgentActions + re.totals.heldItems, re.totals.totalMessages)

  // Software reconciliation
  const sw = SHOWCASE_SCENARIOS.software
  assert.equal(sw.totals.clearPrs + sw.totals.flaggedPrs + sw.totals.heldPrs, sw.totals.totalPrs)

  // Content reconciliation
  const ct = SHOWCASE_SCENARIOS.content
  assert.equal(ct.totals.clearDrops + ct.totals.qcDrops + ct.totals.heldDrops, ct.totals.totalDrops)

  // Structural invariants across all 6 industries
  for (const key of SHOWCASE_INDUSTRIES) {
    const s = SHOWCASE_SCENARIOS[key]
    assert.equal(s.bars.length, 4, `${key}: expected 4 chart bars`)
    assert.equal(s.rows.length, 4, `${key}: expected 4 breakdown rows`)
    assert.equal(s.followups.length, 2, `${key}: expected 2 clickable follow-ups`)
    assert.equal(s.rows.filter(r => r.status === 'held').length, 1, `${key}: expected exactly 1 naturally held row`)
    for (const bar of s.bars) {
      assert.ok(bar.ratio > 0 && bar.ratio <= 100, `${key}/${bar.id}: bar ratio out of bounds`)
    }
  }
})

for (const lang of locales) {
  test(`${lang}: homepage and all 6 industries render split-sheet showcase without select or break-it checkbox`, async () => {
    const i18n = createInstance()
    await i18n.init({ resources, lng: lang, fallbackLng: false, interpolation: { escapeValue: false } })

    for (const industryKey of [undefined, ...SHOWCASE_INDUSTRIES]) {
      const html = renderToStaticMarkup(
        createElement(I18nextProvider, { i18n }, createElement(MemoryRouter, null, createElement(Explorer, { industryKey }))),
      )
      const activeKey = industryKey || 'legal'
      const explorer = resources[lang].translation.capabilityExplorer
      const task = explorer.tasks[activeKey]
      const tabMatches = html.match(/role="tab"/g) || []

      assert.ok(!html.includes('<select'), `${lang}/${activeKey}: native select dropdown must be removed`)
      assert.ok(!html.includes('type="checkbox"'), `${lang}/${activeKey}: break-it checkbox must be removed`)
      assert.ok(!html.includes('role="dialog"'), `${lang}/${activeKey}: modal should be closed by default`)
      assert.ok(html.includes('role="tablist"'), `${lang}/${activeKey}: visible pill tablist required`)
      assert.equal(tabMatches.length, industryKey ? 3 : 6, `${lang}/${activeKey}: expected ${industryKey ? 3 : 6} visible pill tabs`)
      assert.ok(html.includes('role="status"'), `${lang}/${activeKey}: live status region required`)
      assert.ok(html.includes('<svg'), `${lang}/${activeKey}: inline SVG bar chart required`)
      assert.ok(html.includes('showcase-attachment-card'), `${lang}/${activeKey}: generated report attachment card required in chat`)
      assert.ok(html.includes('showcase-attachment-btn'), `${lang}/${activeKey}: pulsing attachment CTA button required in chat`)
      assert.ok(html.includes(escapeHtml(explorer.attachmentBadge)), `${lang}/${activeKey}: attachment badge missing`)
      assert.ok(html.includes(escapeHtml(explorer.openAttachmentBtn)), `${lang}/${activeKey}: open attachment CTA missing`)
      assert.ok(html.includes(escapeHtml(explorer.expandReportBtn)), `${lang}/${activeKey}: expand report button missing`)
      assert.ok(html.includes(escapeHtml(task.attachmentTitle)), `${lang}/${activeKey}: attachment title missing`)
      assert.ok(html.includes(escapeHtml(task.headline)), `${lang}/${activeKey}: report headline missing`)
      assert.ok(html.includes(escapeHtml(task.prompt)), `${lang}/${activeKey}: owner prompt missing`)
      assert.ok(!html.includes('capabilityExplorer.'), `${lang}/${activeKey}: raw translation key leaked`)

      if (!industryKey) {
        assert.ok(html.includes('href="/industries/legal"'), `${lang}: homepage must link to active industry route`)
      }
    }
  })
}

test('pop-up report modal renders accessible dialog with sticky header, full report, and unique DOM IDs across all 8 locales', async () => {
  for (const lang of locales) {
    const i18n = createInstance()
    await i18n.init({ resources, lng: lang, fallbackLng: false, interpolation: { escapeValue: false } })
    const explorer = resources[lang].translation.capabilityExplorer

    for (const industryKey of SHOWCASE_INDUSTRIES) {
      const task = explorer.tasks[industryKey]
      const html = renderToStaticMarkup(
        createElement(
          I18nextProvider,
          { i18n },
          createElement(MemoryRouter, null, createElement(Explorer, { industryKey, defaultModalOpen: true })),
        ),
      )

      assert.ok(html.includes('role="dialog"'), `${lang}/${industryKey}: dialog role required`)
      assert.ok(html.includes('aria-modal="true"'), `${lang}/${industryKey}: aria-modal required`)
      assert.ok(html.includes('showcase-modal-header'), `${lang}/${industryKey}: sticky modal header required`)
      assert.ok(html.includes(escapeHtml(explorer.modalGeneratedPill)), `${lang}/${industryKey}: generated pill required in modal`)
      assert.ok(html.includes(escapeHtml(explorer.closeModal)), `${lang}/${industryKey}: close button label required`)
      assert.ok(html.includes(escapeHtml(explorer.demoGate)), `${lang}/${industryKey}: demo gate notice required`)
      assert.ok(html.includes(escapeHtml(task.attachmentTitle)), `${lang}/${industryKey}: report title required in modal`)

      // Ensure zero duplicate DOM id attributes (especially SVG pattern IDs) when modal + inline report coexist
      const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
      assert.equal(new Set(ids).size, ids.length, `${lang}/${industryKey}: duplicate DOM id detected when modal is open`)
    }
  }
})

test('public showcase corpus has no private source references or external data calls', async () => {
  const corpus = JSON.stringify(resources)
  assert.doesNotMatch(corpus, /(?:\/home\/|\.secrets\/|knowledge\/|state\/|BEGIN PRIVATE KEY)/i)
  const component = await readFile(new URL('../src/components/CapabilityExplorer.jsx', import.meta.url), 'utf8')
  assert.doesNotMatch(component, /fetch\(|XMLHttpRequest|localStorage|https?:/)
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8')
  assert.match(html, /<noscript>[\s\S]*mailto:hello@peoplefree\.work[\s\S]*<\/noscript>/)
})

test('actual locale initializer updates the document language on first load and selection', { timeout: 5000 }, async () => {
  const previousWindow = globalThis.window
  const previousDocument = globalThis.document
  globalThis.window = { location: { search: '?lang=fr' } }
  globalThis.document = { documentElement: { lang: 'en' } }
  try {
    const { default: i18n } = await vite.ssrLoadModule('/src/i18n.js')
    if (!i18n.isInitialized) await new Promise(resolve => i18n.on('initialized', resolve))
    assert.equal(i18n.language, 'fr')
    assert.equal(globalThis.document.documentElement.lang, 'fr')
    await i18n.changeLanguage('es')
    assert.equal(globalThis.document.documentElement.lang, 'es')
  } finally {
    if (previousWindow === undefined) delete globalThis.window
    else globalThis.window = previousWindow
    if (previousDocument === undefined) delete globalThis.document
    else globalThis.document = previousDocument
  }
})
