<script setup>
import { computed } from 'vue'
import { renderMarkdown } from '@/utils/studyMarkdown'

const props = defineProps({ content: { type: String, required: true } })
const html = computed(() => renderMarkdown(props.content))
</script>

<template>
  <div class="study-markdown" v-html="html"></div>
</template>

<style scoped>
.study-markdown {
  color: #334155;
  line-height: 1.85;
  overflow-wrap: anywhere;
}
.study-markdown :deep(h2),
.study-markdown :deep(h3),
.study-markdown :deep(h4) {
  color: #172033;
  line-height: 1.4;
  scroll-margin-top: 2rem;
}
.study-markdown :deep(h3) {
  font-size: 1.18rem;
  margin: 2rem 0 0.8rem;
}
.study-markdown :deep(p) {
  margin: 0.9rem 0;
}
.study-markdown :deep(a) {
  color: #1d4ed8;
  text-underline-offset: 3px;
}
.study-markdown :deep(ul),
.study-markdown :deep(ol) {
  padding-left: 1.5rem;
}
.study-markdown :deep(li) {
  margin: 0.5rem 0;
}
.study-markdown :deep(blockquote) {
  margin: 1.2rem 0;
  padding: 0.2rem 1.25rem;
  border-left: 3px solid #2563eb;
  background: #eff6ff;
  border-radius: 0 0.6rem 0.6rem 0;
}
.study-markdown :deep(code) {
  font-family: Consolas, monospace;
  font-size: 0.88em;
  background: #f1f5f9;
  padding: 0.12rem 0.3rem;
  border-radius: 0.25rem;
}
.study-markdown :deep(pre) {
  overflow-x: auto;
  padding: 1.25rem;
  background: #172033;
  color: #e2e8f0;
  border-radius: 0.7rem;
  line-height: 1.65;
}
.study-markdown :deep(pre code) {
  background: transparent;
  padding: 0;
  color: inherit;
}
.study-markdown :deep(.study-table) {
  overflow-x: auto;
  margin: 1rem 0;
  border: 1px solid #dbe2ea;
  border-radius: 0.65rem;
}
.study-markdown :deep(table) {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
  line-height: 1.65;
}
.study-markdown :deep(th),
.study-markdown :deep(td) {
  min-width: 9rem;
  padding: 0.8rem 1rem;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid #e7ecf2;
}
.study-markdown :deep(th) {
  color: #172033;
  background: #f4f7fb;
}
.study-markdown :deep(tr:last-child td) {
  border-bottom: 0;
}
.study-markdown :deep(.study-flow) {
  list-style-position: inside;
  padding: 0;
}
.study-markdown :deep(.study-flow li) {
  padding: 0.8rem 1rem;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  border-radius: 0.5rem;
}
@media print {
  .study-markdown :deep(pre) {
    white-space: pre-wrap;
  }
  .study-markdown :deep(.study-table) {
    overflow: visible;
  }
}
</style>
