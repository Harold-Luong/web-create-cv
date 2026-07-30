<script setup>
import logoUrl from '@/assets/img/logo.png'
import { useRouter } from 'vue-router'
import { useCvStore } from '@/stores/cv'

const router = useRouter()
const store = useCvStore()

const templates = [
    {
        id: 'modern',
        name: 'Modern Blue',
        description: 'Hai cột rõ ràng, phù hợp cho các vị trí công nghệ và sản phẩm.',
        color: '#2563eb',
        className: 'template-card--modern',
    },
    {
        id: 'minimal',
        name: 'Clean Minimal',
        description: 'Dải thông tin ba cột phía trên, nội dung chính tối giản bên dưới.',
        color: '#111827',
        className: 'template-card--minimal',
    },
    {
        id: 'elegant',
        name: 'Elegant Violet',
        description: 'Phong cách thanh lịch dành cho sáng tạo, truyền thông và quản lý.',
        color: '#7c3aed',
        className: 'template-card--elegant',
    },
    {
        id: 'faang',
        name: 'FAANG Professional',
        description: 'Một cột ATS-friendly, tập trung vào kinh nghiệm và thành tích định lượng.',
        color: '#111827',
        className: 'template-card--faang',
    },
]

function selectTemplate(templateId) {
    store.applyTemplate(templateId)
    router.push({ name: 'editor', params: { id: templateId } })
}
</script>

<template>
    <div class="templates-page">
        <header>
            <RouterLink class="brand" to="/">
                <img :src="logoUrl" alt="" aria-hidden="true" />
                <span>CV Studio</span>
            </RouterLink>
            <RouterLink class="back-link" to="/">← Trang chủ</RouterLink>
        </header>

        <main>
            <div class="templates-heading">
                <p>Thư viện mẫu</p>
                <h1>Chọn nền tảng cho CV của bạn</h1>
                <span>Bạn có thể thay đổi màu sắc, font chữ và bố cục bất cứ lúc nào trong editor.</span>
            </div>

            <div class="template-grid">
                <article v-for="template in templates" :key="template.id" class="template-card">
                    <div class="template-preview" :class="template.className" :style="{ '--accent': template.color }">
                        <div class="template-preview__top"></div>
                        <div class="template-preview__content">
                            <div class="template-preview__aside"><i></i><i></i><i></i><i></i></div>
                            <div class="template-preview__main"><b></b><i></i><i></i><b></b><i></i><i></i></div>
                        </div>
                    </div>
                    <div class="template-card__content">
                        <div>
                            <h2>{{ template.name }}</h2>
                            <p>{{ template.description }}</p>
                        </div>
                        <button type="button" @click="selectTemplate(template.id)">Dùng mẫu này</button>
                    </div>
                </article>
            </div>
        </main>
    </div>
</template>

<style scoped>
.templates-page {
    min-height: 100dvh;
    color: #172033;
    background: #f4f7fb;
}

header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 76rem;
    margin: 0 auto;
    padding: 1.25rem 2rem;
}

.brand,
.back-link {
    color: inherit;
    font-weight: 800;
    text-decoration: none;
}

.brand {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    font-size: 1.25rem;
}

.brand img {
    width: 2rem;
    height: 2rem;
    border-radius: 0.45rem;
}

.back-link {
    color: #64748b;
    font-size: 0.9rem;
}

main {
    max-width: 76rem;
    margin: 0 auto;
    padding: 4rem 2rem 6rem;
}

.templates-heading {
    max-width: 43rem;
}

.templates-heading>p {
    margin: 0 0 0.75rem;
    color: #2563eb;
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

h1 {
    margin: 0;
    font-size: clamp(2.25rem, 5vw, 4rem);
    line-height: 1.05;
    letter-spacing: -0.05em;
}

.templates-heading span {
    display: block;
    margin-top: 1rem;
    color: #64748b;
}

.template-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.5rem;
    margin-top: 3rem;
}

.template-card {
    overflow: hidden;
    background: #ffffff;
    border: 1px solid #dbe2ea;
    border-radius: 1rem;
    transition:
        transform 180ms ease,
        box-shadow 180ms ease;
}

.template-card:hover {
    box-shadow: 0 1.25rem 3rem rgb(15 23 42 / 12%);
    transform: translateY(-0.3rem);
}

.template-preview {
    aspect-ratio: 1 / 1.08;
    margin: 1.25rem 1.25rem 0;
    padding: 10%;
    background: #ffffff;
    border: 1px solid #e7ecf2;
    box-shadow: 0 0.75rem 2rem rgb(15 23 42 / 9%);
}

.template-preview__top {
    height: 22%;
    margin: -12.5% -12.5% 9%;
    background: var(--accent);
}

.template-preview__content {
    display: grid;
    grid-template-columns: 0.38fr 1fr;
    gap: 10%;
}

.template-card--minimal .template-preview__top {
    height: 18%;
    background: var(--accent);
    border-bottom: 0;
}

.template-card--minimal .template-preview__content {
    grid-template-columns: 1fr;
    gap: 8%;
}

.template-card--minimal .template-preview__aside {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8%;
    padding: 6%;
    background: #f1f5f9;
    border-bottom: 1px solid #dbe2ea;
}

.template-card--elegant .template-preview__top {
    height: 18%;
    margin: -4% 0 9%;
    border-radius: 0 0 0.45rem 0.45rem;
    box-shadow: 0 0.35rem 0.7rem color-mix(in srgb, var(--accent) 20%, transparent);
}

.template-card--elegant .template-preview__content {
    grid-template-columns: 1fr 0.38fr;
}

.template-card--elegant .template-preview__aside {
    order: 2;
    padding-left: 18%;
    border-left: 1px solid color-mix(in srgb, var(--accent) 25%, white);
}

.template-card--faang .template-preview__top {
    height: 15%;
    margin: -5% 0 8%;
    background: transparent;
    border-bottom: 0.15rem solid var(--accent);
}

.template-card--faang .template-preview__content {
    grid-template-columns: 1fr;
    gap: 0.3rem;
}

.template-card--faang .template-preview__aside {
    display: none;
}

.template-card--faang .template-preview__main {
    gap: 0.35rem;
}

.template-card--faang .template-preview b {
    width: 42%;
    height: 0.28rem;
    background: var(--accent);
    border-radius: 0;
}

.template-preview__aside,
.template-preview__main {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
}

.template-preview i,
.template-preview b {
    display: block;
    width: 100%;
    height: 0.3rem;
    background: #dbe2ea;
    border-radius: 1rem;
}

.template-preview b {
    width: 58%;
    height: 0.4rem;
    margin-top: 0.45rem;
    background: var(--accent);
}

.template-card__content {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 14rem;
    padding: 1.5rem;
}

.template-card h2 {
    margin: 0;
    font-size: 1.2rem;
}

.template-card p {
    margin: 0.5rem 0 1.5rem;
    color: #64748b;
    font-size: 0.9rem;
}

button {
    width: 100%;
    padding: 0.75rem 1rem;
    color: #ffffff;
    font-weight: 700;
    cursor: pointer;
    background: #172033;
    border: 0;
    border-radius: 0.65rem;
}

@media (max-width: 70rem) {
    .template-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 38rem) {

    header,
    main {
        padding-right: 1rem;
        padding-left: 1rem;
    }

    main {
        padding-top: 2.5rem;
    }

    .template-grid {
        grid-template-columns: 1fr;
    }
}
</style>
