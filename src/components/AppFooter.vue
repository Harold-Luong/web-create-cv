<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useCvStore } from '@/stores/cv'

const store = useCvStore()
const { lastSavedAt } = storeToRefs(store)

const saveStatus = computed(() => {
    if (!lastSavedAt.value) return 'Đã lưu lúc --'

    return `Đã lưu lúc ${lastSavedAt.value.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
    })}`
})
</script>

<template>
    <footer>
        <p>Dữ liệu lưu cục bộ trên trình duyệt của bạn</p>
        <p>{{ saveStatus }}</p>
        <p>Khổ giấy A4 · Dùng chức năng “Save as PDF” trong cửa sổ in</p>
    </footer>
</template>

<style scoped>
footer {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    flex-shrink: 0;
    align-items: center;
    gap: 1rem;
    padding: 0.55rem 1.25rem;
    color: var(--layout-muted-text);
    background: var(--layout-surface);
    border-top: 1px solid var(--layout-border);
}

footer > p:last-child {
    justify-self: end;
}

p {
    margin: 0;
    font-size: 0.68rem;
    line-height: 1.5;
}

@media (max-width: 48rem) {
    footer {
        grid-template-columns: 1fr;
        justify-items: center;
        text-align: center;
    }

    footer > p:last-child {
        justify-self: center;
    }
}

@media print {
    footer {
        display: none;
    }
}
</style>
