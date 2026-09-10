import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { faangExample, faangTheme } from '@/data/faangExample'

const STORAGE_KEY = 'web-create-cv:document'

const createId = () => crypto.randomUUID()

const createDefaultCv = () => ({
  profile: {
    fullName: 'Nguyễn Minh Anh',
    jobTitle: 'Frontend Developer',
    email: 'minhanh@example.com',
    phone: '090 123 4567',
    address: 'Hồ Chí Minh, Việt Nam',
    avatarUrl: '',
    summary:
      'Frontend Developer tập trung vào trải nghiệm người dùng, hiệu năng và những sản phẩm web dễ bảo trì.',
  },
  theme: {
    templateStyle: 'modern',
    primaryColor: '#2563eb',
    headerBackgroundColor: '#2563eb',
    headerHeight: 48,
    headerMarginTop: 0,
    headerMarginRight: 0,
    headerMarginBottom: 0,
    headerMarginLeft: 0,
    headerPaddingTop: 10,
    headerPaddingRight: 13,
    headerPaddingBottom: 10,
    headerPaddingLeft: 13,
    textColor: '#172033',
    fontFamily: "Inter, 'Segoe UI', sans-serif",
    fontSize: 14,
    sectionGap: 18,
    layout: 'two-columns',
    showSectionTitles: true,
  },
  headerBlocks: [
    { id: 'avatar', type: 'avatar', alignment: 'left', visible: true },
    { id: 'identity', type: 'identity', alignment: 'left' },
    { id: 'contact', type: 'contact', alignment: 'right' },
  ],
  sections: [
    {
      id: createId(),
      type: 'summary',
      title: 'Giới thiệu',
      visible: true,
      column: 'main',
      alignment: 'left',
    },
    {
      id: createId(),
      type: 'experience',
      title: 'Kinh nghiệm',
      visible: true,
      column: 'main',
      alignment: 'left',
    },
    {
      id: createId(),
      type: 'projects',
      title: 'Dự án',
      visible: true,
      column: 'main',
      alignment: 'left',
    },
    {
      id: createId(),
      type: 'skills',
      title: 'Kỹ năng',
      visible: true,
      column: 'side',
      alignment: 'left',
    },
    {
      id: createId(),
      type: 'education',
      title: 'Học vấn',
      visible: true,
      column: 'side',
      alignment: 'left',
    },
    {
      id: createId(),
      type: 'certifications',
      title: 'Chứng chỉ',
      visible: true,
      column: 'side',
      alignment: 'left',
    },
    {
      id: createId(),
      type: 'highlights',
      title: 'Điểm nổi bật kỹ thuật',
      visible: true,
      column: 'main',
      alignment: 'left',
    },
  ],
  experience: [
    {
      id: createId(),
      company: 'Acme Studio',
      position: 'Frontend Developer',
      startDate: '2023',
      endDate: 'Hiện tại',
      description:
        'Phát triển giao diện Vue, xây dựng component dùng chung và phối hợp cùng đội sản phẩm để cải thiện trải nghiệm người dùng.',
      projects: [
        {
          id: createId(),
          name: 'CV Builder',
          role: 'Frontend Developer',
          link: '',
          description: 'Ứng dụng tạo và xuất CV trực tiếp trên trình duyệt.',
        },
      ],
    },
  ],
  education: [
    {
      id: createId(),
      school: 'Đại học Công nghệ',
      degree: 'Kỹ sư Công nghệ thông tin',
      startDate: '2019',
      endDate: '2023',
    },
  ],
  skills: ['Vue 3', 'JavaScript', 'HTML & CSS', 'Git'],
  skillGroups: [],
  highlights: [],
  projects: [],
  certifications: ['TOEIC 800', 'Google UX Design Foundations'],
})

const normalizeCv = (savedCv) => {
  const defaultCv = createDefaultCv()
  if (!savedCv || typeof savedCv !== 'object') return defaultCv

  const savedTheme = savedCv.theme ?? {}

  const defaultSections = new Map(defaultCv.sections.map((section) => [section.type, section]))
  const savedSections = Array.isArray(savedCv.sections) ? savedCv.sections : []
  const sections = savedSections.map((section) => ({
    ...defaultSections.get(section.type),
    ...section,
    alignment: section.alignment ?? 'left',
  }))

  for (const section of defaultCv.sections) {
    if (!sections.some((savedSection) => savedSection.type === section.type)) sections.push(section)
  }

  const defaultHeaderBlocks = new Map(
    defaultCv.headerBlocks.map((headerBlock) => [headerBlock.type, headerBlock]),
  )
  const savedHeaderBlocks = Array.isArray(savedCv.headerBlocks) ? savedCv.headerBlocks : []
  const headerBlocks = savedHeaderBlocks.map((headerBlock) => ({
    ...defaultHeaderBlocks.get(headerBlock.type),
    ...headerBlock,
    alignment: headerBlock.alignment ?? 'left',
    visible:
      headerBlock.type === 'avatar'
        ? (headerBlock.visible ?? true)
        : defaultHeaderBlocks.get(headerBlock.type)?.visible,
  }))

  for (const headerBlock of defaultCv.headerBlocks) {
    if (!headerBlocks.some((savedBlock) => savedBlock.type === headerBlock.type)) {
      headerBlocks.push(headerBlock)
    }
  }

  return {
    ...defaultCv,
    ...savedCv,
    profile: { ...defaultCv.profile, ...savedCv.profile },
    theme: {
      ...defaultCv.theme,
      ...savedTheme,
      headerBackgroundColor:
        savedTheme.headerBackgroundColor ??
        savedTheme.primaryColor ??
        defaultCv.theme.headerBackgroundColor,
    },
    headerBlocks,
    sections,
    experience: Array.isArray(savedCv.experience)
      ? savedCv.experience.map((experience) => ({
          ...experience,
          projects: Array.isArray(experience.projects) ? experience.projects : [],
        }))
      : defaultCv.experience,
    education: Array.isArray(savedCv.education) ? savedCv.education : defaultCv.education,
    skills: Array.isArray(savedCv.skills) ? savedCv.skills : defaultCv.skills,
    skillGroups: Array.isArray(savedCv.skillGroups) ? savedCv.skillGroups : [],
    highlights: Array.isArray(savedCv.highlights) ? savedCv.highlights : [],
    projects: Array.isArray(savedCv.projects) ? savedCv.projects : defaultCv.projects,
    certifications: Array.isArray(savedCv.certifications)
      ? savedCv.certifications
      : defaultCv.certifications,
  }
}

export const createFaangExampleCv = () => {
  const cv = { ...createDefaultCv(), ...structuredClone(faangExample) }
  Object.assign(cv.theme, faangTheme)
  cv.headerBlocks.find((block) => block.type === 'avatar').visible = false
  const sectionTitles = {
    summary: 'Summary',
    skills: 'Technical Skills',
    experience: 'Experience',
    education: 'Education',
    highlights: 'Engineering Highlights',
    projects: 'Projects',
    certifications: 'Certifications',
  }
  cv.sections.sort(
    (a, b) =>
      Object.keys(sectionTitles).indexOf(a.type) - Object.keys(sectionTitles).indexOf(b.type),
  )
  for (const section of cv.sections) {
    section.title = sectionTitles[section.type]
    section.visible = !['projects', 'certifications', 'highlights'].includes(section.type)
  }
  return cv
}

export const getVisibleSections = (cv) =>
  cv.sections.filter(
    (section) =>
      section.visible &&
      (section.type !== 'projects' || cv.projects.length > 0) &&
      (section.type !== 'highlights' || cv.highlights.length > 0),
  )

const loadCv = () => {
  try {
    const savedCv = localStorage.getItem(STORAGE_KEY)
    return savedCv ? normalizeCv(JSON.parse(savedCv)) : createDefaultCv()
  } catch {
    return createDefaultCv()
  }
}

export const useCvStore = defineStore('cv', () => {
  const cv = ref(loadCv())
  const previewMode = ref(false)
  const lastSavedAt = ref(null)

  const visibleSections = computed(() => getVisibleSections(cv.value))

  watch(
    cv,
    (value) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      lastSavedAt.value = new Date()
    },
    { deep: true },
  )

  function addExperience() {
    cv.value.experience.push({
      id: createId(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
      projects: [],
    })
  }

  function addEducation() {
    cv.value.education.push({
      id: createId(),
      school: '',
      degree: '',
      startDate: '',
      endDate: '',
    })
  }

  function addProject(experienceId) {
    const projects = experienceId
      ? cv.value.experience.find((experience) => experience.id === experienceId)?.projects
      : cv.value.projects
    if (!projects) return

    projects.push({
      id: createId(),
      name: '',
      role: '',
      link: '',
      description: '',
    })
  }

  function removeExperienceProject(experienceId, projectId) {
    const experience = cv.value.experience.find((item) => item.id === experienceId)
    if (!experience) return

    experience.projects = experience.projects.filter((project) => project.id !== projectId)
  }

  function moveProjectToExperience(projectId, experienceId) {
    const experience = cv.value.experience.find((item) => item.id === experienceId)
    const projectIndex = cv.value.projects.findIndex((project) => project.id === projectId)
    if (!experience || projectIndex < 0) return

    const [project] = cv.value.projects.splice(projectIndex, 1)
    experience.projects.push(project)
  }

  function removeItem(collection, id) {
    cv.value[collection] = cv.value[collection].filter((item) => item.id !== id)
  }

  function moveSection(sourceId, targetId) {
    const sourceIndex = cv.value.sections.findIndex((section) => section.id === sourceId)
    const targetIndex = cv.value.sections.findIndex((section) => section.id === targetId)

    if (sourceIndex < 0 || targetIndex < 0 || sourceIndex === targetIndex) return

    const [sourceSection] = cv.value.sections.splice(sourceIndex, 1)
    cv.value.sections.splice(targetIndex, 0, sourceSection)
  }

  function moveHeaderBlock(sourceId, targetId) {
    const sourceIndex = cv.value.headerBlocks.findIndex(
      (headerBlock) => headerBlock.id === sourceId,
    )
    const targetIndex = cv.value.headerBlocks.findIndex(
      (headerBlock) => headerBlock.id === targetId,
    )

    if (sourceIndex < 0 || targetIndex < 0 || sourceIndex === targetIndex) return

    const [sourceBlock] = cv.value.headerBlocks.splice(sourceIndex, 1)
    cv.value.headerBlocks.splice(targetIndex, 0, sourceBlock)
  }

  function ensureCvSchema() {
    cv.value = normalizeCv(cv.value)
  }

  function applyTemplate(templateId) {
    const templates = {
      modern: {
        templateStyle: 'modern',
        primaryColor: '#2563eb',
        headerBackgroundColor: '#2563eb',
        textColor: '#172033',
        fontFamily: "Inter, 'Segoe UI', sans-serif",
        headerHeight: 48,
        headerMarginTop: 0,
        headerMarginRight: 0,
        headerMarginBottom: 0,
        headerMarginLeft: 0,
        headerPaddingTop: 10,
        headerPaddingRight: 13,
        headerPaddingBottom: 10,
        headerPaddingLeft: 13,
        sectionGap: 18,
        layout: 'two-columns',
      },
      minimal: {
        templateStyle: 'minimal',
        primaryColor: '#111827',
        headerBackgroundColor: '#111827',
        textColor: '#111827',
        fontFamily: "Arial, 'Helvetica Neue', sans-serif",
        headerHeight: 40,
        headerMarginTop: 0,
        headerMarginRight: 0,
        headerMarginBottom: 0,
        headerMarginLeft: 0,
        headerPaddingTop: 6,
        headerPaddingRight: 15,
        headerPaddingBottom: 6,
        headerPaddingLeft: 15,
        sectionGap: 16,
        layout: 'two-columns',
      },
      elegant: {
        templateStyle: 'elegant',
        primaryColor: '#7c3aed',
        headerBackgroundColor: '#7c3aed',
        textColor: '#292524',
        fontFamily: "Georgia, 'Times New Roman', serif",
        headerHeight: 44,
        headerMarginTop: 0,
        headerMarginRight: 10,
        headerMarginBottom: 0,
        headerMarginLeft: 10,
        headerPaddingTop: 7,
        headerPaddingRight: 9,
        headerPaddingBottom: 7,
        headerPaddingLeft: 9,
        sectionGap: 20,
        layout: 'two-columns',
      },
      faang: faangTheme,
    }

    Object.assign(cv.value.theme, templates[templateId] ?? templates.modern)

    const avatarBlock = cv.value.headerBlocks.find((headerBlock) => headerBlock.type === 'avatar')
    if (avatarBlock) avatarBlock.visible = templateId !== 'faang'
  }

  function resetCv() {
    cv.value = createDefaultCv()
  }

  function loadFaangExample() {
    cv.value = createFaangExampleCv()
    previewMode.value = false
  }

  return {
    cv,
    previewMode,
    lastSavedAt,
    visibleSections,
    addExperience,
    addEducation,
    addProject,
    removeExperienceProject,
    moveProjectToExperience,
    removeItem,
    moveSection,
    moveHeaderBlock,
    ensureCvSchema,
    applyTemplate,
    resetCv,
    loadFaangExample,
  }
})
