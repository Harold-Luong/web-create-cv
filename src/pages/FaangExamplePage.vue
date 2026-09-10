<script setup>
import { useRouter } from 'vue-router'
import CvPreview from '@/components/cv/CvPreview.vue'
import { createFaangExampleCv, useCvStore } from '@/stores/cv'

const router = useRouter()
const example = createFaangExampleCv()

function editExample() {
  const savedDocument = localStorage.getItem('web-create-cv:document')
  if (
    savedDocument &&
    !window.confirm('Dùng CV ví dụ sẽ thay thế CV đang lưu trên trình duyệt. Tiếp tục?')
  )
    return
  const store = useCvStore()
  store.loadFaangExample()
  router.push({ name: 'editor', params: { id: 'faang' } })
}

function downloadPdf() {
  window.print()
}
</script>

<template>
  <div class="example-page">
    <header class="example-toolbar">
      <div>
        <RouterLink to="/templates">← Thư viện mẫu</RouterLink>
        <h1>FAANG Professional · CV ví dụ</h1>
        <p>Software Engineer · Backend / Full-Stack</p>
      </div>
      <nav aria-label="Công cụ CV ví dụ">
        <RouterLink class="interview-link" to="/interview">Ôn phỏng vấn</RouterLink>
        <button type="button" @click="downloadPdf">Tải PDF</button>
        <button class="primary-button" type="button" @click="editExample">
          Chỉnh sửa bản ví dụ
        </button>
      </nav>
    </header>
    <main class="example-content">
      <CvPreview :document="example" read-only />
    </main>
  </div>
</template>

<style scoped>
.example-page {
  min-height: 100dvh;
  color: var(--layout-text);
  background: var(--layout-background);
}

.example-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 2rem;
  background: white;
  border-bottom: 1px solid var(--layout-border);
}

.example-toolbar a {
  color: var(--layout-primary);
  font-size: 0.85rem;
  text-decoration: none;
}

h1 {
  margin: 0.4rem 0 0;
  font-size: 1.2rem;
}

p {
  margin: 0.3rem 0 0;
  color: var(--layout-muted-text);
  font-size: 0.85rem;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

button {
  padding: 0.7rem 1rem;
  color: var(--layout-text);
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  background: white;
  border: 1px solid var(--layout-border);
  border-radius: 0.5rem;
}

.primary-button {
  color: white;
  background: var(--layout-primary);
  border-color: var(--layout-primary);
}

.example-toolbar .interview-link {
  align-self: center;
  padding: 0.7rem 0.5rem;
  font-weight: 700;
}

.example-content {
  overflow-x: auto;
  padding: 2rem;
}

@media (max-width: 48rem) {
  .example-toolbar {
    align-items: flex-start;
    flex-direction: column;
    padding: 1rem;
  }

  .example-content {
    padding: 1rem;
  }
}

@media print {
  .example-toolbar {
    display: none;
  }

  .example-page,
  .example-content {
    width: 210mm;
    min-height: 0;
    margin: 0;
    padding: 0;
    overflow: visible;
    background: white;
  }
}
</style>
