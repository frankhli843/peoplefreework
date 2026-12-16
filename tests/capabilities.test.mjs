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
const resources = Object.fromEntries(await Promise.all(locales.map(async lang => [lang, { translation: JSON.parse(await readFile(new URL(`../src/locales/${lang}.json`, import.meta.url), 'utf8')) }])))
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } })
after(() => vite.close())
const { default: Explorer } = await vite.ssrLoadModule('/src/components/CapabilityExplorer.jsx')
const capabilityIndustries = Object.keys(resources.en.translation.capabilityExplorer.tasks)
const leaves = (value, path = '') => value && typeof value === 'object'
  ? Object.entries(value).flatMap(([key, child]) => leaves(child, `${path}.${key}`)).sort()
  : [path]

test('all eight locales have the same complete schema, with distinct complete industry cases', () => {
  const expected = leaves(resources.en.translation)
  for (const lang of locales) {
    const copy = resources[lang].translation
    assert.deepEqual(leaves(copy), expected, `${lang} must not silently fall back to English`)
    const tasks = Object.values(copy.capabilityExplorer.tasks)
    assert.equal(new Set(tasks.map(task => task.question)).size, 6)
    for (const task of tasks) {
      for (const value of Object.values(task)) assert.ok(typeof value === 'string' && value.trim())
      assert.notEqual(task.output, task.held, `${lang}: missing evidence must change the conclusion`)
    }
  }
})

for (const lang of locales) {
  test(`${lang}: homepage and every industry render real localized inputs, output and review controls`, async () => {
    const i18n = createInstance()
    await i18n.init({ resources, lng: lang, fallbackLng: false, interpolation: { escapeValue: false } })
    for (const industryKey of [undefined, ...capabilityIndustries]) {
      const html = renderToStaticMarkup(createElement(I18nextProvider, { i18n }, createElement(MemoryRouter, null, createElement(Explorer, { industryKey }))))
      const task = resources[lang].translation.capabilityExplorer.tasks[industryKey || 'legal']
      assert.ok(html.includes('type="checkbox"'), `${industryKey}: missing-input control`)
      assert.ok(html.includes('role="status"'), `${industryKey}: changes announced`)
      assert.ok(html.includes(task.question.replaceAll('&', '&amp;').replaceAll("'", '&#x27;')))
      assert.ok(!html.includes('capabilityExplorer.'))
      assert.equal(html.includes('<select'), !industryKey)
      if (!industryKey) assert.ok(html.includes('href="/industries/legal"'))
    }
  })
}

test('public showcase corpus has no private source references or external data calls', async () => {
  const corpus = JSON.stringify(resources)
  assert.doesNotMatch(corpus, /(?:\/home\/|\.secrets\/|knowledge\/|state\/|BEGIN PRIVATE KEY)/i)
  const component = await readFile(new URL('../src/components/CapabilityExplorer.jsx', import.meta.url), 'utf8')
  assert.doesNotMatch(component, /fetch\(|XMLHttpRequest|localStorage|https?:/)
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8')
  assert.match(html, /<noscript>[\s\S]*mailto:hello@peoplefree.work[\s\S]*<\/noscript>/)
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
