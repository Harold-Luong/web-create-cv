import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import { renderToString } from '@vue/server-renderer'
import { createServer } from 'vite'

const legacyCv = {
    profile: {
        fullName: 'Header Test',
        jobTitle: 'Frontend Developer',
        email: 'header@test.dev',
        phone: '090 000 0000',
        address: 'Hồ Chí Minh',
    },
    theme: {
        primaryColor: '#2563eb',
        textColor: '#172033',
        fontFamily: 'Arial, sans-serif',
        fontSize: 14,
        sectionGap: 18,
        layout: 'two-columns',
        showSectionTitles: true,
    },
    sections: [],
}

globalThis.localStorage = {
    getItem: () => JSON.stringify(legacyCv),
    setItem: () => { },
}

const vite = await createServer({
    appType: 'custom',
    server: { middlewareMode: true },
})

try {
    const { default: CvPreview } = await vite.ssrLoadModule('/src/components/cv/CvPreview.vue')
    const app = createSSRApp(CvPreview)
    app.use(createPinia())

    const html = await renderToString(app)
    const expectedContent = [
        'Header Test',
        'Frontend Developer',
        'header@test.dev',
        'cv-header-block--avatar',
        'cv-identity',
        'cv-contact',
        '--cv-header-background',
    ]
    const missingContent = expectedContent.filter((content) => !html.includes(content))

    if (missingContent.length) {
        throw new Error(`CV header is missing: ${missingContent.join(', ')}`)
    }

    console.log('CV header migration and rendering: OK')
} finally {
    await vite.close()
}
