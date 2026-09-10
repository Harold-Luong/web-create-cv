import assert from 'node:assert/strict'
import { createSSRApp, nextTick } from 'vue'
import { createPinia, disposePinia } from 'pinia'
import { renderToString } from '@vue/server-renderer'
import { createServer } from 'vite'

let savedDocument = JSON.stringify({ profile: { fullName: 'Existing user' } })
let writes = 0
globalThis.localStorage = {
  getItem: () => savedDocument,
  setItem: (key, value) => {
    assert.equal(key, 'web-create-cv:document')
    savedDocument = value
    writes++
  },
}

const vite = await createServer({ appType: 'custom', server: { middlewareMode: true } })
const pinia = createPinia()
try {
  const { createFaangExampleCv, useCvStore } = await vite.ssrLoadModule('/src/stores/cv.js')
  const { default: CvPreview } = await vite.ssrLoadModule('/src/components/cv/CvPreview.vue')
  const example = createFaangExampleCv()
  assert.equal(example.profile.fullName, 'LUONG NGUYEN DUC TRONG')
  assert.equal(example.profile.email, 'ductrong.luongnguyen@gmail.com')
  assert.equal(example.profile.phone, '0947787904')
  assert.equal(example.skillGroups.length, 10)
  assert.equal(example.highlights.length, 0)
  assert.deepEqual(
    example.experience.map((item) => item.company),
    ['EVERISE VIETNAM', 'FUJINET SYSTEMS', 'DHSOFT', 'FPT SOFTWARE'],
  )
  assert.deepEqual(
    example.experience.flatMap((item) =>
      item.projects.map(
        (project) => project.description.split('\n').filter((line) => line.startsWith('•')).length,
      ),
    ),
    [6, 8, 5, 4, 2],
  )

  // The public example can render without Pinia and must not touch the saved CV.
  const html = await renderToString(createSSRApp(CvPreview, { document: example, readOnly: true }))
  assert.equal(writes, 0)
  assert.equal(JSON.parse(savedDocument).profile.fullName, 'Existing user')
  assert.ok(!html.includes('contenteditable="true"'))
  assert.ok(!html.includes('cv-header-block--avatar'))
  assert.ok(!html.includes('Mô tả vai trò'))
  assert.ok(!html.includes('TOEIC'))
  assert.ok(html.includes('Technical Skills'))
  assert.ok(!html.includes('Engineering Highlights'))
  const escape = (text) =>
    text
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;')
  const content = [
    ...Object.values(example.profile).filter(Boolean),
    ...example.skillGroups.flatMap((group) => [group.label, group.skills]),
    ...example.highlights,
    ...example.education.flatMap(({ school, degree, startDate, endDate }) => [
      school,
      degree,
      startDate,
      endDate,
    ]),
    ...example.experience.flatMap((item) => [
      item.company,
      item.position,
      item.startDate,
      item.endDate,
      ...item.projects.flatMap((project) => [project.name, project.role, project.description]),
    ]),
  ]
  for (const text of content.filter(Boolean))
    assert.ok(html.includes(escape(text)), `Missing example content: ${text}`)

  const store = useCvStore(pinia)
  assert.equal(store.cv.profile.fullName, 'Existing user')
  assert.deepEqual(store.cv.skillGroups, [])
  assert.deepEqual(store.cv.highlights, [])
  store.loadFaangExample()
  store.cv.profile.fullName = 'Edited example'
  store.cv.skillGroups[0].skills = 'Edited skills'
  store.cv.highlights[0] = 'Edited highlight'
  store.ensureCvSchema()
  await nextTick()
  const saved = JSON.parse(savedDocument)
  assert.equal(saved.profile.fullName, 'Edited example')
  assert.equal(saved.skillGroups[0].skills, 'Edited skills')
  assert.equal(saved.highlights[0], 'Edited highlight')
  assert.equal(createFaangExampleCv().profile.fullName, 'LUONG NGUYEN DUC TRONG')
  assert.equal(createFaangExampleCv().skillGroups[0].skills, 'Java, JavaScript, SQL, HTML, CSS')
  store.applyTemplate('modern')
  store.applyTemplate('faang')
  assert.equal(store.cv.profile.fullName, 'Edited example')
  console.log(
    'FAANG example: complete content, read-only preview, legacy migration and editable copy OK',
  )
} finally {
  disposePinia(pinia)
  await vite.close()
}
