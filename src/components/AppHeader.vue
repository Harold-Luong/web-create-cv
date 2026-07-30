<script setup>
import logoUrl from '@/assets/img/logo.png'
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useCvStore } from '@/stores/cv'

const router = useRouter()
const store = useCvStore()
const { previewMode } = storeToRefs(store)
const showResetConfirm = ref(false)

function resetCv() {
    store.resetCv()
    showResetConfirm.value = false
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
        </div>

        <nav aria-label="Công cụ chỉnh sửa CV">
            <button class="toolbar-button toolbar-button--quiet" type="button" @click="router.push('/templates')">
                Đổi mẫu
            </button>
            <button class="toolbar-button toolbar-button--quiet" type="button" @click="showResetConfirm = true">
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

    <Teleport to="body">
        <div v-if="showResetConfirm" class="modal-backdrop" @click.self="showResetConfirm = false">
            <section
                aria-describedby="reset-confirm-description"
                aria-labelledby="reset-confirm-title"
                aria-modal="true"
                class="confirm-modal"
                role="dialog"
                @keydown.esc="showResetConfirm = false"
            >
                <h2 id="reset-confirm-title">Khôi phục dữ liệu mẫu?</h2>
                <p id="reset-confirm-description">
                    Toàn bộ nội dung và tùy chỉnh CV hiện tại sẽ được thay thế bằng dữ liệu mẫu.
                </p>
                <div class="confirm-modal__actions">
                    <button autofocus class="confirm-modal__cancel" type="button" @click="showResetConfirm = false">
                        Hủy
                    </button>
                    <button class="confirm-modal__submit" type="button" @click="resetCv">Khôi phục</button>
                </div>
            </section>
        </div>
    </Teleport>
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
    align-items: center;
    justify-content: center;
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

.modal-backdrop {
    position: fixed;
    z-index: 100;
    display: grid;
    place-items: center;
    inset: 0;
    padding: 1rem;
    background: rgb(15 23 42 / 55%);
}

.confirm-modal {
    width: min(100%, 26rem);
    padding: 1.5rem;
    color: var(--layout-text);
    background: var(--layout-surface);
    border: 1px solid var(--layout-border);
    border-radius: 0.9rem;
    box-shadow: 0 1.5rem 4rem rgb(15 23 42 / 28%);
}

.confirm-modal h2 {
    margin: 0;
    font-size: 1.1rem;
}

.confirm-modal p {
    margin: 0.65rem 0 0;
    color: var(--layout-muted-text);
    font-size: 0.82rem;
    line-height: 1.6;
}

.confirm-modal__actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.6rem;
    margin-top: 1.25rem;
}

.confirm-modal__actions button {
    min-height: 2.5rem;
    padding: 0.55rem 0.9rem;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    border-radius: 0.55rem;
}

.confirm-modal__cancel {
    color: var(--layout-text);
    background: var(--layout-surface);
    border: 1px solid var(--layout-border);
}

.confirm-modal__submit {
    color: #ffffff;
    background: #dc2626;
    border: 1px solid #dc2626;
}

@media (max-width: 48rem) {
    .app-header {
        align-items: flex-start;
        flex-direction: column;
        padding: 0.75rem 1rem;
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
