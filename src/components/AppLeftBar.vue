<script setup>
import { computed, ref } from 'vue'
import { useCvStore } from '@/stores/cv'

const store = useCvStore()
const avatarInput = ref(null)
const isFaangTemplate = computed(() => store.cv.theme.templateStyle === 'faang')

const skillsText = computed({
    get: () => store.cv.skills.join(', '),
    set: (value) => {
        store.cv.skills = value
            .split(',')
            .map((skill) => skill.trim())
            .filter(Boolean)
    },
})

const certificationsText = computed({
    get: () => store.cv.certifications.join('\n'),
    set: (value) => {
        store.cv.certifications = value
            .split('\n')
            .map((certificate) => certificate.trim())
            .filter(Boolean)
    },
})

function uploadAvatar(event) {
    const [file] = event.target.files
    if (!file) return

    const reader = new FileReader()
    reader.addEventListener('load', () => {
        store.cv.profile.avatarUrl = reader.result
    })
    reader.readAsDataURL(file)
}

function removeAvatar() {
    store.cv.profile.avatarUrl = ''
    if (avatarInput.value) avatarInput.value.value = ''
}
</script>

<template>
    <aside class="editor-sidebar">
        <div class="panel-heading">
            <p>Nội dung CV</p>
            <span>Mọi thay đổi được lưu tự động.</span>
        </div>

        <div class="form-sections">
            <details open>
                <summary>Thông tin cá nhân</summary>
                <div class="form-grid">
                    <label>
                        Họ và tên
                        <input v-model="store.cv.profile.fullName" type="text" />
                    </label>
                    <label>
                        Vị trí ứng tuyển
                        <input v-model="store.cv.profile.jobTitle" type="text" />
                    </label>
                    <label>
                        Email
                        <input v-model="store.cv.profile.email" type="email" />
                    </label>
                    <label>
                        Điện thoại
                        <input v-model="store.cv.profile.phone" type="tel" />
                    </label>
                    <label>
                        Địa chỉ
                        <input v-model="store.cv.profile.address" type="text" />
                    </label>
                    <label v-if="!isFaangTemplate">
                        Ảnh đại diện
                        <input ref="avatarInput" accept="image/*" type="file" @change="uploadAvatar" />
                    </label>
                    <button v-if="store.cv.profile.avatarUrl && !isFaangTemplate" class="text-button" type="button"
                        @click="removeAvatar">
                        Xóa ảnh
                    </button>
                    <label>
                        Giới thiệu
                        <textarea v-model="store.cv.profile.summary" rows="5"></textarea>
                    </label>
                </div>
            </details>

            <details>
                <summary>Kinh nghiệm</summary>
                <div class="repeat-list">
                    <fieldset v-for="(item, index) in store.cv.experience" :key="item.id">
                        <legend>Kinh nghiệm {{ index + 1 }}</legend>
                        <label>Vị trí<input v-model="item.position" type="text" /></label>
                        <label>Công ty<input v-model="item.company" type="text" /></label>
                        <div class="form-row">
                            <label>Bắt đầu<input v-model="item.startDate" type="text" /></label>
                            <label>Kết thúc<input v-model="item.endDate" type="text" /></label>
                        </div>
                        <label>Mô tả<textarea v-model="item.description" rows="4"></textarea></label>
                        <button class="remove-button" type="button" @click="store.removeItem('experience', item.id)">
                            Xóa kinh nghiệm
                        </button>
                    </fieldset>
                    <button class="add-button" type="button" @click="store.addExperience">
                        + Thêm kinh nghiệm
                    </button>
                </div>
            </details>

            <details>
                <summary>Học vấn</summary>
                <div class="repeat-list">
                    <fieldset v-for="(item, index) in store.cv.education" :key="item.id">
                        <legend>Học vấn {{ index + 1 }}</legend>
                        <label>Trường học<input v-model="item.school" type="text" /></label>
                        <label>Chuyên ngành<input v-model="item.degree" type="text" /></label>
                        <div class="form-row">
                            <label>Bắt đầu<input v-model="item.startDate" type="text" /></label>
                            <label>Kết thúc<input v-model="item.endDate" type="text" /></label>
                        </div>
                        <button class="remove-button" type="button" @click="store.removeItem('education', item.id)">
                            Xóa học vấn
                        </button>
                    </fieldset>
                    <button class="add-button" type="button" @click="store.addEducation">
                        + Thêm học vấn
                    </button>
                </div>
            </details>

            <details>
                <summary>Kỹ năng & chứng chỉ</summary>
                <div class="form-grid">
                    <label>
                        Kỹ năng <span class="label-hint">Phân cách bằng dấu phẩy</span>
                        <textarea v-model="skillsText" rows="4"></textarea>
                    </label>
                    <label>
                        Chứng chỉ <span class="label-hint">Mỗi chứng chỉ một dòng</span>
                        <textarea v-model="certificationsText" rows="4"></textarea>
                    </label>
                </div>
            </details>

            <details>
                <summary>Dự án</summary>
                <div class="repeat-list">
                    <fieldset v-for="(item, index) in store.cv.projects" :key="item.id">
                        <legend>Dự án {{ index + 1 }}</legend>
                        <label>Tên dự án<input v-model="item.name" type="text" /></label>
                        <label>Vai trò<input v-model="item.role" type="text" /></label>
                        <label>Liên kết<input v-model="item.link" type="url" placeholder="https://" /></label>
                        <label>Mô tả<textarea v-model="item.description" rows="4"></textarea></label>
                        <button class="remove-button" type="button" @click="store.removeItem('projects', item.id)">
                            Xóa dự án
                        </button>
                    </fieldset>
                    <button class="add-button" type="button" @click="store.addProject">+ Thêm dự án</button>
                </div>
            </details>
        </div>
    </aside>
</template>

<style scoped>
.editor-sidebar {
    min-height: 100%;
    padding: 1.1rem;
    color: var(--layout-text);
    background: var(--layout-surface);
    border-right: 1px solid var(--layout-border);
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

.panel-heading span {
    color: var(--layout-muted-text);
    font-size: 0.72rem;
}

.form-sections {
    display: grid;
    gap: 0.65rem;
    margin-top: 0.85rem;
}

details {
    overflow: hidden;
    border: 1px solid var(--layout-border);
    border-radius: 0.7rem;
}

summary {
    padding: 0.8rem;
    font-size: 0.82rem;
    font-weight: 800;
    cursor: pointer;
    background: #f8fafc;
}

.form-grid,
.repeat-list {
    display: grid;
    gap: 0.8rem;
    padding: 0.85rem;
}

label {
    display: grid;
    gap: 0.3rem;
    color: #475569;
    font-size: 0.72rem;
    font-weight: 700;
}

.label-hint {
    color: #94a3b8;
    font-size: 0.66rem;
    font-weight: 400;
}

input,
textarea,
select {
    width: 100%;
    padding: 0.6rem 0.65rem;
    color: var(--layout-text);
    font-size: 0.78rem;
    font-weight: 400;
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 0.45rem;
    outline: none;
}

input:focus,
textarea:focus,
select:focus {
    border-color: var(--layout-primary);
    box-shadow: 0 0 0 3px rgb(37 99 235 / 10%);
}

textarea {
    resize: vertical;
}

input[type='file'] {
    padding: 0.4rem;
    font-size: 0.68rem;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.55rem;
}

fieldset {
    display: grid;
    gap: 0.7rem;
    margin: 0;
    padding: 0.75rem;
    border: 1px solid #e2e8f0;
    border-radius: 0.55rem;
}

legend {
    padding: 0 0.35rem;
    color: #64748b;
    font-size: 0.68rem;
    font-weight: 800;
}

.add-button,
.remove-button,
.text-button {
    font-size: 0.72rem;
    font-weight: 700;
    cursor: pointer;
    background: transparent;
}

.add-button {
    padding: 0.65rem;
    color: var(--layout-primary);
    border: 1px dashed #93c5fd;
    border-radius: 0.45rem;
}

.remove-button,
.text-button {
    justify-self: start;
    padding: 0;
    color: #dc2626;
    border: 0;
}

@media (max-width: 48rem) {
    .editor-sidebar {
        min-height: auto;
        border-right: 0;
        border-bottom: 1px solid var(--layout-border);
    }
}

@media print {
    .editor-sidebar {
        display: none;
    }
}
</style>
