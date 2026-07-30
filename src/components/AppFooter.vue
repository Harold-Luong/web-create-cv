<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useCvStore } from '@/stores/cv'

const store = useCvStore()
const { lastSavedAt } = storeToRefs(store)

const status = computed(() =>
    lastSavedAt.value
        ? 'Thay đổi đã được lưu trên trình duyệt'
        : 'CV được tự động lưu trên trình duyệt',
)
</script>

<template>
    <footer>
        <p>{{ status }}</p>
        <p>Khổ giấy A4 · Dùng chức năng “Save as PDF” trong cửa sổ in</p>
    </footer>
</template>

<style scoped>
footer {
    display: flex;
    flex-shrink: 0;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.55rem 1.25rem;
    color: var(--layout-muted-text);
    background: var(--layout-surface);
    border-top: 1px solid var(--layout-border);
}

p {
    margin: 0;
    font-size: 0.68rem;
    line-height: 1.5;
}

@media (max-width: 48rem) {
    footer {
        align-items: center;
        flex-direction: column;
    }
}

@media print {
    footer {
        display: none;
    }
}
</style>
