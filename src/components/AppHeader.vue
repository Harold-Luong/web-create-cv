<script setup>
import logoUrl from '@/assets/img/logo.png'
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useCvStore } from '@/stores/cv'

const router = useRouter()
const store = useCvStore()
const { previewMode, lastSavedAt } = storeToRefs(store)

const saveStatus = computed(() => {
    if (!lastSavedAt.value) return 'Đã tải bản lưu gần nhất'

    return `Đã lưu lúc ${lastSavedAt.value.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
    })}`
})

function resetCv() {
    if (window.confirm('Khôi phục toàn bộ CV về dữ liệu mẫu?')) store.resetCv()
}

function downloadPdf() {
    window.print()
}
</script>

<template>
    <header class="app-header editor-toolbar">
        <div class="app-header__brand">
            <button class="brand" type="button" @click="router.push('/')">
                <img :src="logoUrl" alt="" aria-hidden="true" />
                <span class="brand__text">CV Studio</span>
            </button>
            <span>{{ saveStatus }}</span>
        </div>

        <nav aria-label="Công cụ chỉnh sửa CV">
            <button class="toolbar-button toolbar-button--quiet" type="button" @click="router.push('/templates')">
                Đổi mẫu
            </button>
            <button class="toolbar-button toolbar-button--quiet" type="button" @click="resetCv">
                Làm mới
            </button>
            <button class="toolbar-button toolbar-button--quiet" type="button" @click="previewMode = !previewMode">
                {{ previewMode ? 'Quay lại chỉnh sửa' : 'Xem trước' }}
            </button>
            <button class="toolbar-button toolbar-button--primary" type="button" @click="downloadPdf">
                Tải PDF
            </button>
        </nav>
    </header>
</template>

<style scoped>
.app-header {
    position: relative;
    z-index: 10;
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    min-height: 4.25rem;
    padding: 0.75rem 1.25rem;
    color: #ffffff;
    background: #172033;
    border-bottom: 1px solid rgb(255 255 255 / 12%);
    box-shadow: 0 2px 8px rgb(15 23 42 / 12%);
}

.app-header__brand {
    display: flex;
    align-items: baseline;
    gap: 0.8rem;
}

.brand {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0;
    color: #ffffff;
    font-size: 1.1rem;
    font-weight: 800;
    cursor: pointer;
    background: transparent;
    border: 0;
}

.brand img {
    width: 1.8rem;
    height: 1.8rem;
    border-radius: 0.4rem;
}

.brand__text {
    color: #ffffff;
    font-size: 1.1rem;
}

.app-header__brand > span {
    color: #94a3b8;
    font-size: 0.72rem;
}

nav {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.toolbar-button {
    min-height: 2.5rem;
    padding: 0.55rem 0.9rem;
    color: #e2e8f0;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    border: 1px solid rgb(255 255 255 / 15%);
    border-radius: 0.55rem;
}

.toolbar-button--quiet {
    background: rgb(255 255 255 / 7%);
}

.toolbar-button--quiet:hover {
    background: rgb(255 255 255 / 13%);
}

.toolbar-button--primary {
    color: #ffffff;
    background: #2563eb;
    border-color: #2563eb;
}

@media (max-width: 48rem) {
    .app-header {
        align-items: flex-start;
        flex-direction: column;
        padding: 0.75rem 1rem;
    }

    .app-header__brand > span {
        display: none;
    }

    nav {
        width: 100%;
        overflow-x: auto;
    }

    .toolbar-button {
        flex-shrink: 0;
    }
}

@media print {
    .app-header {
        display: none;
    }
}
</style>
