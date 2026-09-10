<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import logoUrl from '@/assets/img/logo.png'
import StudyMarkdown from '@/components/interview/StudyMarkdown.vue'
import {
  interviewDocuments,
  interviewQuestions,
  normalizePractice,
  practiceStorageKey,
} from '@/data/interview'
import { getQuestions, searchableText } from '@/utils/studyMarkdown'

const route = useRoute()
const router = useRouter()
const search = ref('')
const revealed = ref(false)
const contentHeading = ref(null)
const storageAvailable = ref(true)
const practice = ref({})
try {
  practice.value = normalizePractice(JSON.parse(localStorage.getItem(practiceStorageKey) || '{}'))
} catch {
  storageAvailable.value = false
}

const modes = [
  { id: 'guide', label: 'Lộ trình', description: 'Biết cần ôn gì và bắt đầu từ đâu.' },
  { id: 'answers', label: 'Trả lời mẫu', description: 'Hiểu cơ chế, ví dụ và cách diễn đạt.' },
  { id: 'practice', label: 'Luyện trả lời', description: 'Tự nói trước, đối chiếu và cải thiện.' },
]
const mode = computed(() =>
  modes.some((item) => item.id === route.query.mode) ? route.query.mode : 'guide',
)
const document = computed(() => interviewDocuments[mode.value === 'guide' ? 'guide' : 'answers'])
const searchTerms = computed(() => searchableText(search.value.trim()).split(/\s+/).filter(Boolean))
function matches(value) {
  const text = searchableText(value)
  return searchTerms.value.every((term) => text.includes(term))
}
const sections = computed(() =>
  document.value.sections.filter((section) => matches(`${section.title} ${section.markdown}`)),
)
const section = computed(
  () => sections.value.find((item) => item.id === route.query.topic) || sections.value[0],
)
const questions = computed(() =>
  section.value
    ? getQuestions(section.value).filter((item) =>
        matches(`${section.value.title} ${item.title} ${item.markdown}`),
      )
    : [],
)
const question = computed(
  () => questions.value.find((item) => item.id === route.query.question) || questions.value[0],
)
const questionIndex = computed(() =>
  questions.value.findIndex((item) => item.id === question.value?.id),
)
const entry = computed(() => practice.value[question.value?.id] || { note: '', score: null })
const ratedCount = computed(
  () => Object.values(practice.value).filter((item) => item.score !== null).length,
)
const scoreLabels = ['Chưa hiểu', 'Nhớ ý chính', 'Có ví dụ', 'Giải thích sâu']

watch(
  () => [mode.value, question.value?.id],
  () => {
    revealed.value = false
  },
)
watch(
  practice,
  (value) => {
    try {
      localStorage.setItem(practiceStorageKey, JSON.stringify(value))
      storageAvailable.value = true
    } catch {
      storageAvailable.value = false
    }
  },
  { deep: true },
)

async function navigate(query, focus = false) {
  await router.push({ name: 'interview', query })
  if (focus) {
    await nextTick()
    contentHeading.value?.focus({ preventScroll: true })
    contentHeading.value?.scrollIntoView({ block: 'start' })
  }
}
function changeMode(id) {
  search.value = ''
  navigate({ mode: id })
}
function selectSection(item) {
  navigate({ mode: mode.value, topic: item.id }, true)
}
function selectQuestion(id) {
  navigate({ mode: 'practice', topic: section.value.id, question: id })
}
function updateEntry(patch) {
  if (!question.value) return
  practice.value = { ...practice.value, [question.value.id]: { ...entry.value, ...patch } }
}
</script>

<template>
  <div class="interview-page">
    <a class="skip-link" href="#study-content">Đến nội dung ôn tập</a>
    <header class="study-header">
      <RouterLink class="study-brand" to="/">
        <img :src="logoUrl" alt="" />
        <span>CV Studio</span>
      </RouterLink>
      <nav aria-label="Điều hướng chính">
        <RouterLink to="/templates">Mẫu CV</RouterLink>
        <RouterLink to="/interview" aria-current="page">Ôn phỏng vấn</RouterLink>
        <RouterLink class="cv-link" to="/examples/faang">Xem CV ví dụ →</RouterLink>
      </nav>
    </header>

    <main class="study-shell">
      <section class="study-hero" aria-labelledby="study-title">
        <div>
          <p class="eyebrow">BACKEND / FULL-STACK DEVELOPER</p>
          <h1 id="study-title">Hiểu điều mình làm.<br />Tự tin kể lại.</h1>
          <p class="hero-description">
            Ôn theo CV, hiểu từng quyết định kỹ thuật và luyện trả lời bằng kinh nghiệm của bạn.
          </p>
          <div class="study-stats">
            <span
              ><strong>{{ interviewDocuments.guide.sections.length }}</strong> chủ đề</span
            >
            <span
              ><strong>{{ interviewQuestions.length }}</strong> câu trả lời mẫu</span
            >
            <span><strong>14 ngày</strong> lộ trình gợi ý</span>
          </div>
        </div>
        <aside class="coach-card" aria-label="Cách trả lời phỏng vấn">
          <span class="coach-label">CÔNG THỨC TRẢ LỜI</span>
          <p>Ý chính → Cơ chế → Ví dụ → Đánh đổi</p>
          <span
            >Nói 60–90 giây, rồi dừng để người phỏng vấn hỏi sâu. Chọn ví dụ thật và nói rõ phần bạn
            trực tiếp làm.</span
          >
          <button type="button" @click="changeMode('practice')">Bắt đầu luyện →</button>
        </aside>
      </section>

      <nav class="mode-nav" aria-label="Cách ôn tập">
        <button
          v-for="item in modes"
          :key="item.id"
          type="button"
          :aria-pressed="mode === item.id"
          @click="changeMode(item.id)"
        >
          <strong>{{ item.label }}</strong>
          <span>{{ item.description }}</span>
        </button>
      </nav>

      <div class="study-layout">
        <aside class="topic-sidebar">
          <label for="study-search"
            >Tìm trong {{ mode === 'guide' ? 'lộ trình' : 'câu trả lời' }}</label
          >
          <div class="search-box">
            <input
              id="study-search"
              v-model="search"
              type="search"
              placeholder="Java, upload, transaction…"
            />
          </div>
          <p class="result-count" role="status">
            {{ sections.length }} / {{ document.sections.length }} chủ đề{{
              search ? ' phù hợp' : ''
            }}
          </p>
          <nav class="topic-list" aria-label="Mục lục chủ đề">
            <button
              v-for="item in sections"
              :key="item.id"
              type="button"
              :aria-current="section?.id === item.id ? 'true' : undefined"
              @click="selectSection(item)"
            >
              {{ item.title }}
            </button>
          </nav>
          <a class="download-link" :href="document.url" :download="document.filename"
            >↓ Tải {{ mode === 'guide' ? 'lộ trình' : 'đáp án' }} Markdown</a
          >
          <p v-if="mode === 'practice'" class="progress-note">
            Đã tự đánh giá {{ ratedCount }} / {{ interviewQuestions.length }} câu
          </p>
        </aside>

        <section id="study-content" class="study-content" aria-label="Nội dung ôn tập">
          <template v-if="section">
            <div class="content-topline">
              <span>{{ modes.find((item) => item.id === mode).label }}</span
              ><span>Backend · Full-Stack</span>
            </div>
            <h2 ref="contentHeading" tabindex="-1">{{ section.title }}</h2>
            <template v-if="mode !== 'practice'">
              <details class="document-note">
                <summary>Về tài liệu này</summary>
                <StudyMarkdown :content="document.introduction" />
              </details>
              <StudyMarkdown :content="section.markdown" />
              <div class="chapter-actions">
                <button
                  v-if="mode === 'guide'"
                  type="button"
                  @click="
                    navigate(
                      {
                        mode: 'answers',
                        topic:
                          interviewDocuments.answers.sections[document.sections.indexOf(section)]
                            ?.id,
                      },
                      true,
                    )
                  "
                >
                  Xem trả lời mẫu cho chủ đề →
                </button>
                <button
                  v-else
                  type="button"
                  @click="navigate({ mode: 'practice', topic: section.id }, true)"
                >
                  Tự luyện chủ đề này →
                </button>
              </div>
            </template>
            <template v-else-if="question">
              <p class="practice-help">
                1. Tự nói thành tiếng · 2. Ghi ý chính · 3. Mở đáp án và tự đánh giá
              </p>
              <label class="question-label" for="practice-question"
                >Chọn câu hỏi ({{ questionIndex + 1 }}/{{ questions.length }})</label
              >
              <select
                id="practice-question"
                :value="question.id"
                @change="selectQuestion($event.target.value)"
              >
                <option v-for="item in questions" :key="item.id" :value="item.id">
                  {{ item.title }}
                </option>
              </select>
              <h3 class="practice-prompt">{{ question.title }}</h3>
              <label class="question-label" for="practice-note">Ý trả lời và ví dụ của bạn</label>
              <textarea
                id="practice-note"
                :value="entry.note"
                rows="6"
                maxlength="12000"
                placeholder="Ý chính là gì? Bạn đã dùng ở đâu? Nếu xảy ra lỗi thì xử lý thế nào?"
                @input="updateEntry({ note: $event.target.value })"
              ></textarea>
              <p class="save-note" role="status">
                {{
                  storageAvailable
                    ? 'Ghi chú và điểm tự lưu trên trình duyệt này.'
                    : 'Trình duyệt chưa lưu được ghi chú. Hãy sao chép phần cần giữ trước khi rời trang.'
                }}
              </p>
              <button
                class="reveal-button"
                type="button"
                :aria-expanded="revealed"
                aria-controls="sample-answer"
                @click="revealed = !revealed"
              >
                {{ revealed ? 'Ẩn câu trả lời mẫu' : 'Xem câu trả lời mẫu' }}
              </button>
              <div v-if="revealed" id="sample-answer" class="sample-answer">
                <StudyMarkdown :content="question.markdown" />
              </div>
              <fieldset class="self-score">
                <legend>Bạn trả lời được đến đâu?</legend>
                <button
                  v-for="(label, score) in scoreLabels"
                  :key="score"
                  type="button"
                  :aria-pressed="entry.score === score"
                  @click="updateEntry({ score })"
                >
                  {{ score }} · {{ label }}
                </button>
              </fieldset>
              <p class="practice-help">
                Điểm 0–1: ôn lại ý chính. Điểm 2: thêm tình huống lỗi. Điểm 3: luyện diễn đạt ngắn
                hơn.
              </p>
              <div class="question-actions">
                <button
                  type="button"
                  :disabled="questionIndex <= 0"
                  @click="selectQuestion(questions[questionIndex - 1].id)"
                >
                  ← Câu trước
                </button>
                <button
                  type="button"
                  :disabled="questionIndex >= questions.length - 1"
                  @click="selectQuestion(questions[questionIndex + 1].id)"
                >
                  Câu tiếp →
                </button>
              </div>
            </template>
            <p v-else>Không có câu hỏi phù hợp. Thử rút ngắn từ khóa.</p>
          </template>
          <div v-else class="empty-state">
            <h2>Chưa tìm thấy chủ đề</h2>
            <p>Thử một từ khóa ngắn hơn, như “SQL”, “upload” hoặc “kiem thu”.</p>
            <button type="button" @click="search = ''">Xóa tìm kiếm</button>
          </div>
        </section>
      </div>
      <footer class="study-footer">
        Tài liệu theo CV mẫu FAANG và dự án Ads Video Analysis. Điều chỉnh câu trả lời theo kinh
        nghiệm thực tế của bạn.
      </footer>
    </main>
  </div>
</template>

<style scoped>
.interview-page {
  min-height: 100dvh;
  color: #172033;
  background: #f4f7fb;
}
.study-header {
  max-width: 82rem;
  margin: auto;
  padding: 1.25rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.study-brand {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 1.25rem;
  font-weight: 800;
  color: inherit;
  text-decoration: none;
  white-space: nowrap;
}
.study-brand img {
  width: 2rem;
  height: 2rem;
  border-radius: 0.4rem;
}
.study-header nav {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}
.study-header nav a {
  color: #52617a;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 700;
}
.study-header nav a[aria-current] {
  color: #1d4ed8;
}
.study-header nav .cv-link {
  padding: 0.6rem 0.85rem;
  background: white;
  border: 1px solid #dbe2ea;
  border-radius: 0.6rem;
}
.study-shell {
  max-width: 78rem;
  padding: 0 2rem 2rem;
  margin: auto;
}
.study-hero {
  display: grid;
  grid-template-columns: 1fr 22rem;
  gap: 3rem;
  align-items: center;
  padding: 3rem 0;
}
.eyebrow,
.coach-label {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: #2563eb;
}
h1 {
  font-size: clamp(2.3rem, 4.5vw, 3.5rem);
  line-height: 1.15;
  letter-spacing: -0.045em;
  margin: 0.9rem 0;
}
.hero-description {
  max-width: 38rem;
  color: #64748b;
  line-height: 1.8;
}
.study-stats {
  display: flex;
  gap: 1.3rem;
  flex-wrap: wrap;
  font-size: 0.83rem;
  color: #64748b;
  margin-top: 1.5rem;
}
.study-stats strong {
  color: #172033;
}
.coach-card {
  padding: 1.6rem;
  border: 1px solid #cdddf5;
  background: #eaf2ff;
  border-radius: 1rem;
}
.coach-card p {
  font-weight: 800;
  font-size: 1.25rem;
  line-height: 1.55;
  margin: 0.7rem 0;
}
.coach-card > span:last-of-type {
  color: #52617a;
  font-size: 0.85rem;
  line-height: 1.8;
  display: block;
}
.coach-card button {
  border: 0;
  padding: 0;
  margin-top: 1.1rem;
  background: none;
  color: #1d4ed8;
  font-weight: 800;
  cursor: pointer;
}
.mode-nav {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.6rem;
  margin-bottom: 1.5rem;
}
.mode-nav button {
  border: 1px solid #dbe2ea;
  background: white;
  border-radius: 0.75rem;
  padding: 1rem 1.2rem;
  text-align: left;
  color: #172033;
  cursor: pointer;
}
.mode-nav button[aria-pressed='true'] {
  border-color: #2563eb;
  background: #eff6ff;
  box-shadow: inset 0 0 0 1px #2563eb;
}
.mode-nav strong {
  display: block;
  font-size: 1rem;
}
.mode-nav span {
  display: block;
  margin-top: 0.3rem;
  font-size: 0.78rem;
  color: #64748b;
}
.study-layout {
  display: grid;
  grid-template-columns: 17rem minmax(0, 1fr);
  gap: 1.5rem;
  align-items: start;
}
.topic-sidebar {
  position: sticky;
  top: 1rem;
  max-height: calc(100dvh - 2rem);
  overflow-y: auto;
  padding-right: 0.2rem;
}
.topic-sidebar label,
.question-label {
  display: block;
  font-size: 0.84rem;
  font-weight: 700;
  margin-bottom: 0.6rem;
}
input,
select,
textarea {
  box-sizing: border-box;
  width: 100%;
  border: 1px solid #cbd5e1;
  background: white;
  border-radius: 0.55rem;
  padding: 0.75rem;
  color: #172033;
  font-size: 0.9rem;
}
textarea {
  resize: vertical;
  line-height: 1.7;
}
select {
  text-overflow: ellipsis;
}
.result-count,
.progress-note {
  color: #64748b;
  font-size: 0.75rem;
}
.topic-list {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.topic-list button {
  border: 0;
  border-radius: 0.5rem;
  background: transparent;
  padding: 0.7rem 0.8rem;
  text-align: left;
  font-size: 0.82rem;
  line-height: 1.55;
  color: #52617a;
  cursor: pointer;
}
.topic-list button:hover {
  background: #e7eef8;
}
.topic-list button[aria-current] {
  background: #dfeaff;
  color: #1d4ed8;
  font-weight: 800;
}
.download-link {
  display: block;
  padding: 1rem 0.5rem;
  margin-top: 0.7rem;
  border-top: 1px solid #dbe2ea;
  color: #1d4ed8;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.8rem;
}
.study-content {
  min-width: 0;
  background: white;
  border: 1px solid #dbe2ea;
  border-radius: 1rem;
  padding: clamp(1.2rem, 3vw, 2.5rem);
}
.content-topline {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  color: #64748b;
  font-size: 0.73rem;
}
.content-topline span:first-child {
  color: #2563eb;
  font-weight: 700;
}
.study-content h2 {
  font-size: 1.7rem;
  line-height: 1.4;
  margin: 1rem 0 1.5rem;
  letter-spacing: -0.025em;
  scroll-margin-top: 1rem;
}
.chapter-actions {
  border-top: 1px solid #e7ecf2;
  padding-top: 1.5rem;
  margin-top: 2rem;
}

.document-note {
  margin-bottom: 1.5rem;
  color: #64748b;
  font-size: 0.85rem;
}

.document-note summary {
  cursor: pointer;
  color: #52617a;
}
.chapter-actions button,
.question-actions button,
.empty-state button {
  border: 1px solid #dbe2ea;
  padding: 0.75rem 1rem;
  border-radius: 0.55rem;
  background: #f4f7fb;
  color: #1d4ed8;
  cursor: pointer;
  font-weight: 700;
  font-size: 0.85rem;
}
.practice-help,
.save-note {
  font-size: 0.8rem;
  color: #64748b;
  line-height: 1.8;
}
.practice-prompt {
  font-size: 1.2rem;
  line-height: 1.6;
  margin: 1.75rem 0;
}
.reveal-button {
  border: 0;
  background: #2563eb;
  color: white;
  border-radius: 0.55rem;
  padding: 0.8rem 1rem;
  cursor: pointer;
  font-weight: 700;
}
.sample-answer {
  border-top: 1px solid #dbe2ea;
  margin-top: 1.5rem;
  padding-top: 0.5rem;
}
.self-score {
  padding: 0;
  border: 0;
  margin: 2rem 0 0.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.self-score legend {
  font-size: 0.85rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
}
.self-score button {
  border: 1px solid #dbe2ea;
  border-radius: 0.5rem;
  padding: 0.65rem;
  font-size: 0.8rem;
  background: white;
  color: #52617a;
  cursor: pointer;
}
.self-score button[aria-pressed='true'] {
  border-color: #2563eb;
  background: #eff6ff;
  color: #1d4ed8;
}
.question-actions {
  display: flex;
  justify-content: space-between;
  gap: 0.8rem;
  margin-top: 1.5rem;
}
.question-actions button:disabled {
  opacity: 0.45;
  cursor: default;
}
.study-footer {
  max-width: 50rem;
  margin: 2rem auto 0;
  text-align: center;
  color: #64748b;
  font-size: 0.78rem;
  line-height: 1.8;
}
.skip-link {
  position: absolute;
  top: -5rem;
  left: 1rem;
  padding: 0.6rem 1rem;
  background: white;
  z-index: 10;
}
.skip-link:focus {
  top: 1rem;
}
:is(button, a, input, select, textarea):focus-visible {
  outline: 3px solid #93b4f5;
  outline-offset: 3px;
}
@media (max-width: 64rem) {
  .study-hero {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 2rem 0;
  }
  .coach-card {
    max-width: none;
  }
  .study-layout {
    grid-template-columns: 14rem minmax(0, 1fr);
    gap: 1rem;
  }
}
@media (max-width: 44rem) {
  .study-header {
    flex-wrap: wrap;
    padding: 1rem;
  }
  .study-header nav {
    gap: 1rem;
  }
  .study-header nav a {
    font-size: 0.8rem;
  }
  .study-shell {
    padding: 0 1rem 1.5rem;
  }
  .study-layout {
    grid-template-columns: 1fr;
  }
  .topic-sidebar {
    position: static;
    max-height: none;
  }
  .topic-list {
    max-height: 12rem;
    overflow-y: auto;
  }
  .mode-nav button {
    padding: 0.8rem 0.4rem;
    text-align: center;
  }
  .mode-nav strong {
    font-size: 0.8rem;
  }
  .mode-nav span {
    display: none;
  }
  .study-content h2 {
    font-size: 1.35rem;
  }
}
@media print {
  .study-header,
  .study-hero,
  .mode-nav,
  .topic-sidebar,
  .study-footer,
  .chapter-actions,
  .question-actions,
  .self-score,
  .reveal-button,
  .skip-link {
    display: none;
  }
  .study-shell {
    padding: 12mm;
  }
  .study-layout {
    display: block;
  }
  .study-content {
    border: 0;
    padding: 0;
  }
}
</style>
