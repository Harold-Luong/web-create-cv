import assert from 'node:assert/strict'
import { createSSRApp, nextTick } from 'vue'
import { createPinia, disposePinia } from 'pinia'
import { renderToString } from '@vue/server-renderer'
import { createServer } from 'vite'

const storageKey = 'web-create-cv:document'
const legacyProject = {
  id: 'legacy-project',
  name: 'Legacy project',
  role: 'Developer',
  link: 'https://example.com/project',
  description: 'Existing project details',
}
let savedDocument = JSON.stringify({
  experience: [
    { id: 'company-a', company: 'Company A', description: 'Existing experience details' },
    { id: 'company-b', company: 'Company B', projects: [] },
    { id: 'company-c', company: 'Company C', projects: null },
  ],
  projects: [legacyProject],
})

globalThis.localStorage = {
  getItem: (key) => (key === storageKey ? savedDocument : null),
  setItem: (key, value) => {
    assert.equal(key, storageKey)
    savedDocument = value
  },
}

const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true },
})
const pinia = createPinia()
const reloadedPinia = createPinia()

try {
  const { useCvStore } = await vite.ssrLoadModule('/src/stores/cv.js')
  const { default: CvPreview } = await vite.ssrLoadModule('/src/components/cv/CvPreview.vue')
  const store = useCvStore(pinia)

  assert.equal(store.cv.experience[0].description, 'Existing experience details')
  assert.ok(store.cv.experience.every((experience) => experience.projects.length === 0))
  assert.deepEqual(store.cv.projects, [legacyProject])

  store.addProject('company-a')
  store.addProject('company-a')
  store.addProject('company-b')
  const [firstProject, secondProject] = store.cv.experience[0].projects
  const otherProject = store.cv.experience[1].projects[0]
  firstProject.name = 'First company project'
  secondProject.name = 'Second company project'
  otherProject.name = 'Other company project'
  assert.equal(new Set([firstProject.id, secondProject.id, otherProject.id]).size, 3)

  store.removeExperienceProject('company-a', firstProject.id)
  assert.deepEqual(store.cv.experience[0].projects, [secondProject])
  assert.equal(store.cv.experience[1].projects[0].id, otherProject.id)
  store.moveProjectToExperience(legacyProject.id, 'missing-company')
  assert.deepEqual(store.cv.projects, [legacyProject])
  store.moveProjectToExperience(legacyProject.id, 'company-b')
  assert.deepEqual(store.cv.experience[1].projects[1], legacyProject)
  assert.equal(store.cv.projects.length, 0)
  assert.ok(!store.visibleSections.some((section) => section.type === 'projects'))

  store.addExperience()
  assert.deepEqual(store.cv.experience.at(-1).projects, [])
  store.removeItem('experience', store.cv.experience.at(-1).id)
  store.removeItem('experience', 'company-c')
  await nextTick()
  const expectedDocument = JSON.parse(savedDocument)
  const reloadedStore = useCvStore(reloadedPinia)
  reloadedStore.ensureCvSchema()
  reloadedStore.ensureCvSchema()
  assert.deepEqual(JSON.parse(JSON.stringify(reloadedStore.cv)), expectedDocument)

  for (const template of ['modern', 'minimal', 'elegant', 'faang']) {
    reloadedStore.applyTemplate(template)
    const app = createSSRApp(CvPreview)
    app.use(reloadedPinia)
    const html = await renderToString(app)
    assert.equal((html.match(/class="project-list experience-projects"/g) ?? []).length, 2)
    assert.ok(html.indexOf('Company A') < html.indexOf('Second company project'))
    assert.ok(html.indexOf('Second company project') < html.indexOf('Company B'))
    assert.ok(html.indexOf('Company B') < html.indexOf('Other company project'))
    assert.equal((html.match(/Legacy project/g) ?? []).length, 1)
    assert.ok(html.includes('Existing project details'))
    if (template === 'faang') assert.ok(!html.includes('cv-header-block--avatar'))
  }

  reloadedStore.removeItem('experience', 'company-a')
  assert.deepEqual(
    reloadedStore.cv.experience.map((experience) => experience.id),
    ['company-b'],
  )
  assert.equal(reloadedStore.cv.experience[0].projects.length, 2)
  reloadedStore.addProject()
  assert.equal(reloadedStore.cv.projects.length, 1)
  assert.ok(reloadedStore.visibleSections.some((section) => section.type === 'projects'))
  reloadedStore.resetCv()
  assert.equal(reloadedStore.cv.experience[0].projects[0].name, 'CV Builder')
  assert.equal(reloadedStore.cv.projects.length, 0)
  console.log('CV experience projects: migration, editing, persistence and four templates OK')
} finally {
  disposePinia(pinia)
  disposePinia(reloadedPinia)
  await vite.close()
}
