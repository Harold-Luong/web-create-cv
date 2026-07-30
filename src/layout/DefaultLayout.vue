<script setup lang="js">
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
import AppLeftBar from '@/components/AppLeftBar.vue'
import AppRightBar from '@/components/AppRightBar.vue'
import { useCvStore } from '@/stores/cv'

const store = useCvStore()
</script>

<template>
    <div class="layout" :class="{ 'layout--preview': store.previewMode }">
        <AppHeader />
        <main class="layout__content">
            <div class="layout__left-bar">
                <AppLeftBar />
            </div>

            <section class="layout__main">
                <RouterView />
            </section>

            <div class="layout__right-bar">
                <AppRightBar />
            </div>
        </main>
        <AppFooter />
    </div>
</template>

<style lang="css" scoped>
.layout {
    display: flex;
    flex-direction: column;
    height: 100dvh;
    overflow: hidden;
    color: var(--layout-text);
    background: var(--layout-background);
}

.layout--preview .layout__content {
    grid-template-columns: minmax(0, 1fr);
}

.layout--preview .layout__left-bar,
.layout--preview .layout__right-bar {
    display: none;
}

.layout__content {
    display: grid;
    grid-template-columns: minmax(14rem, 20%) minmax(0, 1fr) minmax(14rem, 20%);
    flex: 1;
    min-height: 0;
}

.layout__left-bar,
.layout__right-bar,
.layout__main {
    min-width: 0;
}

.layout__left-bar,
.layout__right-bar {
    overflow-y: auto;
}

.layout__main {
    overflow: auto;
    padding: 1.5rem;
    background: var(--layout-background);
}

:global(*) {
    box-sizing: border-box;
}

:global(body) {
    margin: 0;
}

@media (max-width: 48rem) {
    .layout {
        height: auto;
        min-height: 100dvh;
        overflow: visible;
    }

    .layout__content {
        grid-template-columns: 1fr;
    }

    .layout__left-bar,
    .layout__right-bar,
    .layout__main {
        overflow: visible;
    }

    .layout__main {
        padding: 1rem;
    }
}

@media print {

    .layout,
    .layout__content,
    .layout__main {
        display: block;
        width: 210mm;
        height: auto;
        min-height: 0;
        margin: 0;
        padding: 0;
        overflow: visible;
        background: #ffffff;
    }

    .layout__left-bar,
    .layout__right-bar {
        display: none;
    }
}
</style>
