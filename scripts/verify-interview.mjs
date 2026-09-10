import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { createRouter, createMemoryHistory, RouterView } from 'vue-router'
import { createServer } from 'vite'
import {
  getQuestions,
  inlineMarkdown,
  renderMarkdown,
  searchableText,
  splitDocument,
} from '../src/utils/studyMarkdown.js'

const guide = await readFile(new URL('../INTERVIEW_PREP.md', import.meta.url), 'utf8')
const answers = await readFile(new URL('../INTERVIEW_ANSWERS.md', import.meta.url), 'utf8')
const guideSections = splitDocument(guide).sections
const answerSections = splitDocument(answers).sections
assert.equal(guideSections.length, 16)
assert.equal(answerSections.length, guideSections.length)
const questions = answerSections.flatMap(getQuestions)
assert.ok(questions.length >= 80, 'All knowledge groups need substantive sample answers')
assert.equal(new Set(questions.map((item) => item.id)).size, questions.length)
for (const [index, section] of answerSections.entries()) {
  assert.ok(section.title.startsWith(`${index + 1}.`))
  assert.ok(getQuestions(section).every((question) => question.markdown.length > 150))
}

assert.equal(searchableText('Đồng bộ kết quả'), 'dong bo ket qua')
assert.equal(splitDocument('## Topic\n```js\n## Inside code\n```').sections.length, 1)
const malicious = renderMarkdown(
  '<img src=x onerror=alert(1)>\n\n<script>alert(1)</script>\n\n[bad](javascript:alert) [bad](data:text/html,test)',
)
assert.ok(!malicious.includes('<img'))
assert.ok(!malicious.includes('<script'))
assert.ok(!malicious.includes('href='))
assert.ok(inlineMarkdown('[docs](https://example.com)').includes('rel="noopener noreferrer"'))
assert.ok(inlineMarkdown('`<b>` **safe**').includes('<code>&lt;b&gt;</code>'))
const table = renderMarkdown('| Code | Meaning |\n| --- | --- |\n| `a | b` | text |')
assert.equal((table.match(/<td>/g) || []).length, 2)
assert.ok(table.includes('<code>a | b</code>'))
assert.ok(renderMarkdown(guide).includes('class="study-flow"'))
assert.ok(renderMarkdown(answers).includes('ROW_NUMBER()'))
assert.ok(!renderMarkdown(guide).includes('```'))

let writes = 0
const cvDocument = JSON.stringify({ profile: { fullName: 'Existing CV' } })
globalThis.localStorage = {
  getItem: (key) => (key === 'web-create-cv:document' ? cvDocument : null),
  setItem: () => {
    writes++
  },
}
const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false } })
try {
  const { default: InterviewPage } = await vite.ssrLoadModule('/src/pages/InterviewPage.vue')
  const { normalizePractice, practiceStorageKey } =
    await vite.ssrLoadModule('/src/data/interview.js')
  assert.notEqual(practiceStorageKey, 'web-create-cv:document')
  assert.deepEqual(normalizePractice(null), {})
  assert.deepEqual(normalizePractice([]), {})
  const questionId = questions[0].id
  const normalized = normalizePractice({
    [questionId]: { note: 'My answer', score: 2 },
    unknown: { note: 'Not a question', score: 3 },
  })
  assert.deepEqual(Object.keys(normalized), [questionId])
  assert.equal(normalized[questionId].note, 'My answer')
  assert.equal(normalizePractice({ [questionId]: { note: 42, score: 10 } })[questionId].score, null)
  for (const mode of ['guide', 'answers', 'practice', 'invalid']) {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/interview', name: 'interview', component: InterviewPage },
        { path: '/:pathMatch(.*)*', component: { render: () => null } },
      ],
    })
    await router.push(`/interview?mode=${mode}`)
    await router.isReady()
    const app = createSSRApp({ render: () => h(RouterView) })
    app.use(router)
    const html = await renderToString(app)
    assert.ok(html.includes('Hiểu điều mình làm.'))
    assert.ok(html.includes('/assets/') || html.includes('INTERVIEW_'))
    if (mode === 'practice') {
      assert.ok(html.includes('practice-note'))
      assert.ok(!html.includes('id="sample-answer"'), 'Practice hides the answer initially')
    }
  }
  assert.equal(writes, 0, 'Reading study documents must not write to LocalStorage')
  assert.equal(localStorage.getItem('web-create-cv:document'), cvDocument)
  console.log(
    `Interview: 16 matched topics, ${questions.length} answers, safe Markdown, routes and storage OK`,
  )
} finally {
  await vite.close()
}
