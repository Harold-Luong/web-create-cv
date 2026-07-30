<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import CvSection from '@/components/cv/CvSection.vue'
import { useCvStore } from '@/stores/cv'

const store = useCvStore()
store.ensureCvSchema()

const { cv } = storeToRefs(store)

const fallbackHeaderBlocks = [
    { id: 'avatar', type: 'avatar', alignment: 'left', visible: true },
    { id: 'identity', type: 'identity', alignment: 'left' },
    { id: 'contact', type: 'contact', alignment: 'right' },
]

const headerBlocks = computed(() =>
    Array.isArray(cv.value.headerBlocks) && cv.value.headerBlocks.length
        ? cv.value.headerBlocks
        : fallbackHeaderBlocks,
)

const visibleHeaderBlocks = computed(() =>
    headerBlocks.value.filter(
        (headerBlock) =>
            headerBlock.type !== 'avatar' ||
            (cv.value.theme.templateStyle !== 'faang' && headerBlock.visible !== false),
    ),
)

const mainSections = computed(() => {
    const sections = store.visibleSections
    return cv.value.theme.layout === 'one-column'
        ? sections
        : sections.filter((section) => section.column === 'main')
})

const sideSections = computed(() =>
    cv.value.theme.layout === 'two-columns'
        ? store.visibleSections.filter((section) => section.column === 'side')
        : [],
)

function getContrastColor(hexColor) {
    const hex = hexColor?.replace('#', '')
    if (!/^[\da-f]{6}$/i.test(hex)) return '#ffffff'

    const [red, green, blue] = hex.match(/.{2}/g).map((channel) => {
        const value = Number.parseInt(channel, 16) / 255
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
    })
    const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue

    return luminance > 0.179 ? '#111827' : '#ffffff'
}

const pageStyle = computed(() => ({
    '--cv-primary': cv.value.theme.primaryColor,
    '--cv-header-background': cv.value.theme.headerBackgroundColor,
    '--cv-header-text': getContrastColor(cv.value.theme.headerBackgroundColor),
    '--cv-header-height': `${cv.value.theme.headerHeight}mm`,
    '--cv-header-margin': [
        cv.value.theme.headerMarginTop,
        cv.value.theme.headerMarginRight,
        cv.value.theme.headerMarginBottom,
        cv.value.theme.headerMarginLeft,
    ]
        .map((value) => `${value}mm`)
        .join(' '),
    '--cv-header-padding': [
        cv.value.theme.headerPaddingTop,
        cv.value.theme.headerPaddingRight,
        cv.value.theme.headerPaddingBottom,
        cv.value.theme.headerPaddingLeft,
    ]
        .map((value) => `${value}mm`)
        .join(' '),
    '--cv-text': cv.value.theme.textColor,
    '--cv-font': cv.value.theme.fontFamily,
    '--cv-font-size': `${cv.value.theme.fontSize}px`,
    '--cv-section-gap': `${cv.value.theme.sectionGap}px`,
    '--cv-header-columns': visibleHeaderBlocks.value
        .map((headerBlock) => {
            if (headerBlock.type === 'avatar') return 'max-content'
            if (headerBlock.type === 'contact') {
                return cv.value.theme.templateStyle === 'faang'
                    ? 'fit-content(75mm)'
                    : 'fit-content(54mm)'
            }
            return 'minmax(0, 1fr)'
        })
        .join(' '),
}))

const avatarInitials = computed(() =>
    cv.value.profile.fullName
        .split(/\s+/)
        .filter(Boolean)
        .slice(-2)
        .map((word) => word.charAt(0).toUpperCase())
        .join(''),
)

function updateProfile(field, event) {
    cv.value.profile[field] = event.currentTarget.textContent.trim()
}
</script>

<template>
    <div class="preview-stage">
        <article class="cv-page" :class="[
            `cv-page--${cv.theme.templateStyle || 'modern'}`,
            { 'cv-page--one-column': cv.theme.layout === 'one-column' },
        ]" :style="pageStyle">
            <header class="cv-header">
                <template v-for="headerBlock in visibleHeaderBlocks" :key="headerBlock.id">
                    <div v-if="headerBlock.type === 'avatar'" class="cv-header-block cv-header-block--avatar"
                        :class="`cv-header-block--${headerBlock.alignment}`">
                        <div class="cv-avatar">
                            <img v-if="cv.profile.avatarUrl" :src="cv.profile.avatarUrl" alt="Ảnh đại diện" />
                            <span v-else>{{ avatarInitials }}</span>
                        </div>
                    </div>

                    <div v-if="headerBlock.type === 'identity'" class="cv-header-block cv-identity"
                        :class="`cv-header-block--${headerBlock.alignment}`">
                        <h1 contenteditable="true" spellcheck="false" @blur="updateProfile('fullName', $event)">
                            {{ cv.profile.fullName }}
                        </h1>
                        <p contenteditable="true" spellcheck="false" @blur="updateProfile('jobTitle', $event)">
                            {{ cv.profile.jobTitle }}
                        </p>
                    </div>

                    <ul v-if="headerBlock.type === 'contact'" class="cv-header-block cv-contact"
                        :class="`cv-header-block--${headerBlock.alignment}`">
                        <li v-if="cv.profile.email" contenteditable="true" @blur="updateProfile('email', $event)">
                            {{ cv.profile.email }}
                        </li>
                        <li v-if="cv.profile.phone" contenteditable="true" @blur="updateProfile('phone', $event)">
                            {{ cv.profile.phone }}
                        </li>
                        <li v-if="cv.profile.address" contenteditable="true" @blur="updateProfile('address', $event)">
                            {{ cv.profile.address }}
                        </li>
                    </ul>
                </template>
            </header>

            <div class="cv-body">
                <aside v-if="sideSections.length" class="cv-sidebar">
                    <CvSection v-for="section in sideSections" :key="section.id" :section="section" compact />
                </aside>

                <main class="cv-main">
                    <CvSection v-for="section in mainSections" :key="section.id" :section="section" />
                </main>
            </div>
        </article>
        <p class="preview-hint">
            Nhấn trực tiếp vào header hoặc nội dung mô tả để chỉnh sửa; dùng bảng bên phải để đổi vị trí
            và căn lề.
        </p>
    </div>
</template>

<style scoped>
.preview-stage {
    width: max-content;
    min-width: 100%;
    padding: 0.25rem 0 2rem;
}

.cv-page {
    width: 210mm;
    min-height: 297mm;
    margin: 0 auto;
    overflow: hidden;
    color: var(--cv-text);
    font-family: var(--cv-font);
    font-size: var(--cv-font-size);
    line-height: 1.45;
    background: #ffffff;
    box-shadow: 0 1rem 3rem rgb(15 23 42 / 16%);
}

.cv-header {
    display: grid;
    box-sizing: border-box;
    grid-template-columns: var(--cv-header-columns,
            max-content minmax(0, 1fr) fit-content(54mm));
    align-items: center;
    gap: 7mm;
    height: var(--cv-header-height, 36mm);
    margin: var(--cv-header-margin, 0);
    padding: var(--cv-header-padding, 10mm 13mm);
    color: var(--cv-header-text, #ffffff);
    background: var(--cv-header-background, var(--cv-primary));
}

.cv-header-block {
    min-width: 0;
}

.cv-header-block--left {
    justify-self: start;
    text-align: left;
}

.cv-header-block--center {
    justify-self: center;
    text-align: center;
}

.cv-header-block--right {
    justify-self: end;
    text-align: right;
}

.cv-avatar {
    width: 28mm;
    height: 28mm;
    overflow: hidden;
    background: rgb(255 255 255 / 20%);
    border: 1.5mm solid rgb(255 255 255 / 35%);
    border-radius: 50%;
}

.cv-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.cv-avatar span {
    display: grid;
    width: 100%;
    height: 100%;
    place-items: center;
    font-size: 1.5em;
    font-weight: 800;
}

.cv-identity h1 {
    margin: 0;
    font-size: 2.15em;
    line-height: 1.08;
    letter-spacing: -0.035em;
}

.cv-identity p {
    margin: 0.35em 0 0;
    font-size: 1.05em;
    opacity: 0.86;
}

.cv-contact {
    width: max-content;
    max-width: 54mm;
    margin: 0;
    padding: 0;
    font-size: 0.78em;
    line-height: 1.75;
    list-style: none;
}

.cv-body {
    display: grid;
    grid-template-columns: 62mm minmax(0, 1fr);
    min-height: calc(297mm - var(--cv-header-height, 46mm));
}

.cv-sidebar {
    padding: 10mm 8mm 12mm 13mm;
    background: color-mix(in srgb, var(--cv-primary) 7%, white);
    border-right: 1px solid color-mix(in srgb, var(--cv-primary) 16%, white);
}

.cv-main {
    padding: 10mm 13mm 12mm 10mm;
}

.cv-page--one-column .cv-body {
    display: block;
}

.cv-page--one-column .cv-main {
    padding: 12mm 15mm;
}

.cv-page--minimal .cv-body {
    display: block;
}

.cv-page--minimal .cv-sidebar {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8mm;
    padding: 8mm 15mm;
    background: #f8fafc;
    border-right: 0;
    border-bottom: 1px solid #d1d5db;
}

.cv-page--minimal .cv-main {
    padding: 10mm 15mm 14mm;
}

.cv-page--elegant .cv-header {
    border-radius: 4mm;
    box-shadow: 0 2mm 5mm rgb(76 29 149 / 16%);
}

.cv-page--elegant .cv-body {
    grid-template-columns: minmax(0, 1fr) 58mm;
}

.cv-page--elegant .cv-sidebar {
    grid-row: 1;
    grid-column: 2;
    padding: 12mm 11mm 12mm 8mm;
    background: color-mix(in srgb, var(--cv-primary) 5%, white);
    border-right: 0;
    border-left: 1px solid color-mix(in srgb, var(--cv-primary) 20%, white);
}

.cv-page--elegant .cv-main {
    grid-row: 1;
    grid-column: 1;
    padding: 12mm 10mm 12mm 15mm;
}

.cv-page--elegant.cv-page--one-column .cv-main {
    grid-row: auto;
    grid-column: auto;
    padding: 14mm 17mm;
}

.cv-page--faang .cv-header {
    gap: 5mm;
    color: var(--cv-text);
    background: #ffffff;
    border-bottom: 0.6mm solid var(--cv-text);
}

.cv-page--faang .cv-identity h1 {
    font-size: 2em;
    letter-spacing: -0.025em;
}

.cv-page--faang .cv-contact {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0 1.2em;
    width: auto;
    max-width: 75mm;
    line-height: 1.5;
}

.cv-page--faang.cv-page--one-column .cv-main {
    padding: 8mm 15mm 12mm;
}

.cv-page--faang [contenteditable='true']:hover,
.cv-page--faang [contenteditable='true']:focus {
    box-shadow: 0 0 0 2px rgb(17 24 39 / 14%);
}

[contenteditable='true'] {
    border-radius: 0.15rem;
    outline: none;
}

[contenteditable='true']:hover,
[contenteditable='true']:focus {
    box-shadow: 0 0 0 2px rgb(255 255 255 / 35%);
}

.preview-hint {
    margin: 1rem auto 0;
    color: #64748b;
    font-size: 0.78rem;
    text-align: center;
}

@media (max-width: 60rem) {
    .preview-stage {
        transform-origin: top left;
    }
}

@media print {
    .preview-stage {
        width: 210mm;
        min-width: 0;
        padding: 0;
    }

    .cv-page {
        margin: 0;
        box-shadow: none;
    }

    .preview-hint {
        display: none;
    }
}
</style>
