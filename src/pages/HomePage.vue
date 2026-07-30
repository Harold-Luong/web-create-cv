<script setup>
import logoUrl from '@/assets/img/logo.png'
</script>

<template>
    <div class="public-page">
        <header class="public-header">
            <RouterLink class="brand" to="/">
                <img :src="logoUrl" alt="" aria-hidden="true" />
                <span>CV Studio</span>
            </RouterLink>
            <nav aria-label="Điều hướng chính">
                <RouterLink to="/templates">Mẫu CV</RouterLink>
                <RouterLink class="nav-cta" to="/editor/default">Tạo CV ngay</RouterLink>
            </nav>
        </header>

        <main>
            <section class="hero">
                <div class="hero__content">
                    <p class="eyebrow">CV chuyên nghiệp, không cần thiết kế</p>
                    <h1>Tạo CV nổi bật trong vài phút</h1>
                    <p class="hero__description">
                        Nhập thông tin một lần, tùy chỉnh giao diện theo phong cách của bạn và tải CV chuẩn A4
                        dưới dạng PDF.
                    </p>
                    <div class="hero__actions">
                        <RouterLink class="button button--primary" to="/templates">Chọn mẫu CV</RouterLink>
                        <RouterLink class="button button--secondary" to="/editor/default">
                            Bắt đầu với mẫu có sẵn
                        </RouterLink>
                    </div>
                    <ul class="hero__benefits" aria-label="Lợi ích">
                        <li>Tự động lưu trên trình duyệt</li>
                        <li>Xem trước theo thời gian thực</li>
                        <li>Xuất PDF miễn phí</li>
                    </ul>
                </div>

                <div class="hero__preview" aria-hidden="true">
                    <div class="preview-paper">
                        <div class="preview-paper__header"></div>
                        <div class="preview-paper__body">
                            <div class="preview-paper__side">
                                <span></span><span></span><span></span><span></span>
                            </div>
                            <div class="preview-paper__main">
                                <strong></strong><span></span><span></span>
                                <strong></strong><span></span><span></span><span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="features" aria-labelledby="feature-title">
                <div class="section-heading">
                    <p class="eyebrow">Tập trung vào nội dung</p>
                    <h2 id="feature-title">Mọi thứ cần thiết cho một CV hoàn chỉnh</h2>
                </div>
                <div class="feature-grid">
                    <article>
                        <span class="feature-number">01</span>
                        <h3>Chỉnh sửa trực tiếp</h3>
                        <p>Cập nhật hồ sơ, kinh nghiệm, học vấn và dự án; bản xem trước thay đổi tức thì.</p>
                    </article>
                    <article>
                        <span class="feature-number">02</span>
                        <h3>Tùy chỉnh linh hoạt</h3>
                        <p>Chọn màu, font, cỡ chữ, khoảng cách và bố cục phù hợp với vị trí ứng tuyển.</p>
                    </article>
                    <article>
                        <span class="feature-number">03</span>
                        <h3>Sẵn sàng gửi đi</h3>
                        <p>CV chuẩn khổ A4 và được tối ưu để lưu thành PDF ngay từ trình duyệt.</p>
                    </article>
                </div>
            </section>
        </main>

        <footer class="public-footer">
            <strong class="footer-brand">
                <img :src="logoUrl" alt="" aria-hidden="true" />
                <span>CV Studio</span>
            </strong>
            <span>Tạo CV rõ ràng. Kể câu chuyện nghề nghiệp tốt hơn.</span>
        </footer>
    </div>
</template>

<style scoped>
.public-page {
    min-height: 100dvh;
    color: #172033;
    background: #f7f9fc;
}

.public-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 76rem;
    margin: 0 auto;
    padding: 1.25rem 2rem;
}

.brand {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    color: #172033;
    font-size: 1.25rem;
    font-weight: 800;
    text-decoration: none;
}

.brand img,
.footer-brand img {
    width: 2rem;
    height: 2rem;
    border-radius: 0.45rem;
}

nav {
    display: flex;
    align-items: center;
    gap: 1.5rem;
}

nav a {
    color: #475569;
    font-weight: 600;
    text-decoration: none;
}

nav .nav-cta {
    padding: 0.65rem 1rem;
    color: #ffffff;
    background: #2563eb;
    border-radius: 0.65rem;
}

.hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(20rem, 0.8fr);
    align-items: center;
    gap: clamp(2rem, 7vw, 7rem);
    max-width: 76rem;
    margin: 0 auto;
    padding: clamp(4rem, 9vw, 8rem) 2rem;
}

.eyebrow {
    margin: 0 0 1rem;
    color: #2563eb;
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

h1 {
    max-width: 11ch;
    margin: 0;
    font-size: clamp(2.75rem, 6vw, 5.25rem);
    line-height: 1.02;
    letter-spacing: -0.055em;
}

.hero__description {
    max-width: 38rem;
    margin: 1.5rem 0 0;
    color: #64748b;
    font-size: 1.12rem;
}

.hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 2rem;
}

.button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 3rem;
    padding: 0.75rem 1.2rem;
    font-weight: 700;
    text-decoration: none;
    border: 1px solid transparent;
    border-radius: 0.75rem;
}

.button--primary {
    color: #ffffff;
    background: #2563eb;
    box-shadow: 0 0.75rem 1.75rem rgb(37 99 235 / 25%);
}

.button--secondary {
    color: #172033;
    background: #ffffff;
    border-color: #dbe2ea;
}

.hero__benefits {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem 1.4rem;
    margin: 1.5rem 0 0;
    padding: 0;
    color: #64748b;
    font-size: 0.85rem;
    list-style: none;
}

.hero__benefits li::before {
    margin-right: 0.45rem;
    color: #16a34a;
    content: '✓';
}

.hero__preview {
    padding: 2rem;
    background: linear-gradient(145deg, #dbeafe, #ede9fe);
    border-radius: 2rem;
    box-shadow: 0 2rem 5rem rgb(30 41 59 / 14%);
    transform: rotate(2deg);
}

.preview-paper {
    aspect-ratio: 210 / 297;
    padding: 9%;
    background: #ffffff;
    border-radius: 0.3rem;
    box-shadow: 0 1rem 2.5rem rgb(15 23 42 / 18%);
}

.preview-paper__header {
    height: 18%;
    margin: -11% -11% 8%;
    background: #2563eb;
}

.preview-paper__body {
    display: grid;
    grid-template-columns: 0.38fr 1fr;
    gap: 10%;
}

.preview-paper__side,
.preview-paper__main {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
}

.preview-paper span,
.preview-paper strong {
    display: block;
    height: 0.32rem;
    background: #dbe2ea;
    border-radius: 2rem;
}

.preview-paper strong {
    width: 60%;
    height: 0.45rem;
    margin-top: 0.7rem;
    background: #2563eb;
}

.features {
    padding: 5rem 2rem 7rem;
    background: #ffffff;
}

.section-heading,
.feature-grid {
    max-width: 76rem;
    margin-right: auto;
    margin-left: auto;
}

.section-heading h2 {
    max-width: 18ch;
    margin: 0;
    font-size: clamp(2rem, 4vw, 3rem);
    line-height: 1.1;
    letter-spacing: -0.035em;
}

.feature-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
    margin-top: 3rem;
}

.feature-grid article {
    padding: 2rem;
    background: #f7f9fc;
    border: 1px solid #e7ecf2;
    border-radius: 1rem;
}

.feature-number {
    color: #2563eb;
    font-size: 0.8rem;
    font-weight: 800;
}

.feature-grid h3 {
    margin: 1.25rem 0 0.5rem;
}

.feature-grid p {
    margin: 0;
    color: #64748b;
}

.public-footer {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.5rem max(2rem, calc((100% - 72rem) / 2));
    color: #94a3b8;
    background: #172033;
}

.public-footer strong {
    color: #ffffff;
}

.footer-brand {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
}

@media (max-width: 48rem) {

    .public-header,
    .hero {
        padding-right: 1rem;
        padding-left: 1rem;
    }

    .public-header nav>a:first-child {
        display: none;
    }

    .hero {
        grid-template-columns: 1fr;
        padding-top: 3rem;
    }

    .hero__preview {
        max-width: 25rem;
        margin: 0 auto;
    }

    .feature-grid {
        grid-template-columns: 1fr;
    }

    .public-footer {
        flex-direction: column;
        padding: 1.5rem 1rem;
    }
}
</style>
