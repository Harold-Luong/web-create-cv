<script setup>
import { computed, ref } from 'vue'
import { useCvStore } from '@/stores/cv'

const store = useCvStore()
store.ensureCvSchema()

const draggedSectionId = ref(null)
const draggedHeaderBlockId = ref(null)
const avatarBlock = computed(() =>
    store.cv.headerBlocks.find((headerBlock) => headerBlock.type === 'avatar'),
)
const isFaangTemplate = computed(() => store.cv.theme.templateStyle === 'faang')

const alignmentOptions = [
    { label: 'Căn trái', value: 'left' },
    { label: 'Căn giữa', value: 'center' },
    { label: 'Căn phải', value: 'right' },
]

const headerBlockLabels = {
    avatar: 'Ảnh đại diện',
    identity: 'Họ tên & chức danh',
    contact: 'Thông tin liên hệ',
}

const fontOptions = [
    { label: 'Inter / Sans serif', value: "Inter, 'Segoe UI', sans-serif" },
    { label: 'Arial', value: "Arial, 'Helvetica Neue', sans-serif" },
    { label: 'Georgia', value: "Georgia, 'Times New Roman', serif" },
    { label: 'Noto Sans JP', value: "'Noto Sans JP', sans-serif" },
]

function dropSection(targetId) {
    if (draggedSectionId.value) store.moveSection(draggedSectionId.value, targetId)
    draggedSectionId.value = null
}

function dropHeaderBlock(targetId) {
    if (draggedHeaderBlockId.value) {
        store.moveHeaderBlock(draggedHeaderBlockId.value, targetId)
    }
    draggedHeaderBlockId.value = null
}
</script>

<template>
    <aside class="settings-panel">
        <div class="panel-heading">
            <p>Giao diện</p>
            <span>Tùy chỉnh cách CV được trình bày.</span>
        </div>

        <section class="settings-section">
            <h2>Phong cách</h2>
            <label class="color-field">
                Màu chủ đạo
                <span>
                    <input v-model="store.cv.theme.primaryColor" type="color" />
                    {{ store.cv.theme.primaryColor }}
                </span>
            </label>
            <label>
                Font chữ
                <select v-model="store.cv.theme.fontFamily">
                    <option v-for="font in fontOptions" :key="font.value" :value="font.value">
                        {{ font.label }}
                    </option>
                </select>
            </label>
            <label>
                Cỡ chữ: {{ store.cv.theme.fontSize }}px
                <input v-model.number="store.cv.theme.fontSize" type="range" min="11" max="17" step="1" />
            </label>
            <label>
                Khoảng cách section: {{ store.cv.theme.sectionGap }}px
                <input v-model.number="store.cv.theme.sectionGap" type="range" min="10" max="28" step="2" />
            </label>
        </section>

        <section class="settings-section">
            <div class="section-heading">
                <h2>Header CV</h2>
                <span>Kéo để đổi vị trí</span>
            </div>
            <label v-if="!isFaangTemplate" class="color-field">
                Màu nền header
                <span>
                    <input v-model="store.cv.theme.headerBackgroundColor" type="color" />
                    {{ store.cv.theme.headerBackgroundColor }}
                </span>
            </label>
            <label>
                Chiều cao (mm)
                <input v-model.number="store.cv.theme.headerHeight" type="number" min="20" max="100" step="1" />
            </label>
            <fieldset class="spacing-fieldset">
                <legend>Margin (mm)</legend>
                <div class="spacing-grid">
                    <label>Trên <input v-model.number="store.cv.theme.headerMarginTop" type="number" min="0" max="40"
                            step="1" /></label>
                    <label>Phải <input v-model.number="store.cv.theme.headerMarginRight" type="number" min="0" max="40"
                            step="1" /></label>
                    <label>Dưới <input v-model.number="store.cv.theme.headerMarginBottom" type="number" min="0" max="40"
                            step="1" /></label>
                    <label>Trái <input v-model.number="store.cv.theme.headerMarginLeft" type="number" min="0" max="40"
                            step="1" /></label>
                </div>
            </fieldset>
            <fieldset class="spacing-fieldset">
                <legend>Padding (mm)</legend>
                <div class="spacing-grid">
                    <label>Trên <input v-model.number="store.cv.theme.headerPaddingTop" type="number" min="0" max="40"
                            step="1" /></label>
                    <label>Phải <input v-model.number="store.cv.theme.headerPaddingRight" type="number" min="0" max="40"
                            step="1" /></label>
                    <label>Dưới <input v-model.number="store.cv.theme.headerPaddingBottom" type="number" min="0"
                            max="40" step="1" /></label>
                    <label>Trái <input v-model.number="store.cv.theme.headerPaddingLeft" type="number" min="0" max="40"
                            step="1" /></label>
                </div>
            </fieldset>
            <label v-if="avatarBlock && !isFaangTemplate" class="switch-field">
                <span>Hiện ảnh đại diện</span>
                <input v-model="avatarBlock.visible" type="checkbox" />
            </label>
            <div class="section-list">
                <div v-for="headerBlock in store.cv.headerBlocks" :key="headerBlock.id"
                    class="section-item header-block-item" draggable="true"
                    @dragstart="draggedHeaderBlockId = headerBlock.id" @dragover.prevent
                    @drop="dropHeaderBlock(headerBlock.id)">
                    <span class="drag-handle" aria-hidden="true">⋮⋮</span>
                    <div>
                        <strong>{{ headerBlockLabels[headerBlock.type] }}</strong>
                        <select v-model="headerBlock.alignment"
                            :aria-label="`Căn lề ${headerBlockLabels[headerBlock.type]}`">
                            <option v-for="alignment in alignmentOptions" :key="alignment.value"
                                :value="alignment.value">
                                {{ alignment.label }}
                            </option>
                        </select>
                    </div>
                </div>
            </div>
        </section>

        <section class="settings-section">
            <h2>Bố cục</h2>
            <div class="segmented-control">
                <button type="button" :class="{ active: store.cv.theme.layout === 'one-column' }"
                    @click="store.cv.theme.layout = 'one-column'">
                    Một cột
                </button>
                <button type="button" :class="{ active: store.cv.theme.layout === 'two-columns' }"
                    @click="store.cv.theme.layout = 'two-columns'">
                    Hai cột
                </button>
            </div>
            <label class="switch-field">
                <span>Hiện tiêu đề section</span>
                <input v-model="store.cv.theme.showSectionTitles" type="checkbox" />
            </label>
        </section>

        <section class="settings-section">
            <div class="section-heading">
                <h2>Thứ tự section</h2>
                <span>Kéo để sắp xếp</span>
            </div>
            <div class="section-list">
                <div v-for="section in store.cv.sections" :key="section.id" class="section-item" draggable="true"
                    @dragstart="draggedSectionId = section.id" @dragover.prevent @drop="dropSection(section.id)">
                    <span class="drag-handle" aria-hidden="true">⋮⋮</span>
                    <div>
                        <input v-model="section.title" type="text" :aria-label="`Tên section ${section.type}`" />
                        <select v-if="store.cv.theme.layout === 'two-columns'" v-model="section.column"
                            :aria-label="`Cột của section ${section.title}`">
                            <option value="side">Cột trái</option>
                            <option value="main">Cột chính</option>
                        </select>
                        <select v-model="section.alignment" :aria-label="`Căn lề ${section.title}`">
                            <option v-for="alignment in alignmentOptions" :key="alignment.value"
                                :value="alignment.value">
                                {{ alignment.label }}
                            </option>
                        </select>
                    </div>
                    <input v-model="section.visible" type="checkbox" :aria-label="`Hiện ${section.title}`" />
                </div>
            </div>
        </section>
    </aside>
</template>

<style scoped>
.settings-panel {
    min-height: 100%;
    padding: 1.1rem;
    color: var(--layout-text);
    background: var(--layout-surface);
    border-left: 1px solid var(--layout-border);
}

.panel-heading {
    padding: 0 0.25rem 1rem;
    border-bottom: 1px solid var(--layout-border);
}

.panel-heading p {
    margin: 0;
    font-size: 1rem;
    font-weight: 800;
}

.panel-heading span,
.section-heading span {
    color: var(--layout-muted-text);
    font-size: 0.7rem;
}

.settings-section {
    display: grid;
    gap: 0.85rem;
    padding: 1rem 0.25rem;
    border-bottom: 1px solid var(--layout-border);
}

.settings-section:last-child {
    border-bottom: 0;
}

h2 {
    margin: 0;
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
}

label {
    display: grid;
    gap: 0.4rem;
    color: #475569;
    font-size: 0.72rem;
    font-weight: 700;
}

select,
.section-item input[type='text'],
input[type='number'] {
    width: 100%;
    min-width: 0;
    padding: 0.55rem 0.6rem;
    color: var(--layout-text);
    font-size: 0.75rem;
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 0.4rem;
}

input[type='range'] {
    width: 100%;
    accent-color: var(--layout-primary);
}

.spacing-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.6rem;
}

.spacing-fieldset {
    min-width: 0;
    margin: 0;
    padding: 0.65rem;
    border: 1px solid #e2e8f0;
    border-radius: 0.5rem;
}

.spacing-fieldset legend {
    padding: 0 0.25rem;
    color: #475569;
    font-size: 0.72rem;
    font-weight: 800;
}

.color-field span {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    font-family: monospace;
    font-size: 0.72rem;
    font-weight: 400;
}

input[type='color'] {
    width: 2.5rem;
    height: 2rem;
    padding: 0.15rem;
    cursor: pointer;
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 0.4rem;
}

.segmented-control {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.35rem;
    padding: 0.25rem;
    background: #f1f5f9;
    border-radius: 0.55rem;
}

.segmented-control button {
    padding: 0.5rem;
    color: #64748b;
    font-size: 0.7rem;
    font-weight: 700;
    cursor: pointer;
    background: transparent;
    border: 0;
    border-radius: 0.4rem;
}

.segmented-control button.active {
    color: var(--layout-text);
    background: #ffffff;
    box-shadow: 0 1px 4px rgb(15 23 42 / 10%);
}

.switch-field {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.switch-field input,
.section-item>input {
    width: 1rem;
    height: 1rem;
    accent-color: var(--layout-primary);
}

.section-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.section-list {
    display: grid;
    gap: 0.45rem;
}

.section-item {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 0.45rem;
    padding: 0.5rem;
    cursor: grab;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 0.5rem;
}

.section-item:active {
    cursor: grabbing;
}

.section-item>div {
    display: grid;
    gap: 0.3rem;
}

.header-block-item strong {
    font-size: 0.7rem;
}

.section-item select {
    padding: 0.3rem 0.45rem;
    font-size: 0.65rem;
}

.drag-handle {
    color: #94a3b8;
    font-size: 0.8rem;
}

@media (max-width: 48rem) {
    .settings-panel {
        min-height: auto;
        border-top: 1px solid var(--layout-border);
        border-left: 0;
    }
}

@media print {
    .settings-panel {
        display: none;
    }
}
</style>
