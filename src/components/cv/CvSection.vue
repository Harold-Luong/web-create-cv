<script setup>
const props = defineProps({
  cv: { type: Object, required: true },
  section: {
    type: Object,
    required: true,
  },
  compact: Boolean,
  readOnly: Boolean,
})

function updateValue(target, field, event) {
  if (props.readOnly) return
  target[field] = event.currentTarget.textContent.trim()
}
</script>

<template>
  <section
    class="cv-section"
    :class="[
      `cv-section--${section.alignment || 'left'}`,
      {
        'cv-section--compact': compact,
        'cv-section--minimal': cv.theme.templateStyle === 'minimal',
        'cv-section--elegant': cv.theme.templateStyle === 'elegant',
        'cv-section--faang': cv.theme.templateStyle === 'faang',
      },
    ]"
  >
    <h2
      v-if="cv.theme.showSectionTitles"
      :contenteditable="!readOnly"
      spellcheck="false"
      @blur="updateValue(section, 'title', $event)"
    >
      {{ section.title }}
    </h2>

    <p
      v-if="section.type === 'summary'"
      class="summary"
      :contenteditable="!readOnly"
      spellcheck="true"
      @blur="updateValue(cv.profile, 'summary', $event)"
    >
      {{ cv.profile.summary }}
    </p>

    <div v-else-if="section.type === 'experience'" class="timeline">
      <article v-for="item in cv.experience" :key="item.id" class="timeline-item">
        <div class="item-heading">
          <div>
            <h3 :contenteditable="!readOnly" @blur="updateValue(item, 'position', $event)">
              {{ item.position || 'Vị trí công việc' }}
            </h3>
            <p :contenteditable="!readOnly" @blur="updateValue(item, 'company', $event)">
              {{ item.company || 'Tên công ty' }}
            </p>
          </div>
          <span
            >{{ item.startDate }}<template v-if="item.startDate || item.endDate"> — </template
            >{{ item.endDate }}</span
          >
        </div>
        <p
          v-if="item.description || (!readOnly && !item.projects.length)"
          class="description"
          :contenteditable="!readOnly"
          @blur="updateValue(item, 'description', $event)"
        >
          {{ item.description || 'Mô tả vai trò và thành tựu nổi bật.' }}
        </p>
        <div v-if="item.projects.length" class="project-list experience-projects">
          <article v-for="project in item.projects" :key="project.id">
            <div class="item-heading">
              <div>
                <h4 :contenteditable="!readOnly" @blur="updateValue(project, 'name', $event)">
                  {{ project.name || 'Tên dự án' }}
                </h4>
                <p
                  v-if="project.role"
                  :contenteditable="!readOnly"
                  @blur="updateValue(project, 'role', $event)"
                >
                  {{ project.role }}
                </p>
              </div>
              <a v-if="project.link" :href="project.link" target="_blank" rel="noreferrer"
                >Liên kết</a
              >
            </div>
            <p
              class="description"
              :contenteditable="!readOnly"
              @blur="updateValue(project, 'description', $event)"
            >
              {{ project.description || 'Mô tả dự án và kết quả đạt được.' }}
            </p>
          </article>
        </div>
      </article>
    </div>

    <div v-else-if="section.type === 'education'" class="timeline">
      <article v-for="item in cv.education" :key="item.id" class="timeline-item">
        <h3 :contenteditable="!readOnly" @blur="updateValue(item, 'degree', $event)">
          {{ item.degree || 'Chuyên ngành' }}
        </h3>
        <p :contenteditable="!readOnly" @blur="updateValue(item, 'school', $event)">
          {{ item.school || 'Trường học' }}
        </p>
        <span
          >{{ item.startDate }}<template v-if="item.startDate || item.endDate"> — </template
          >{{ item.endDate }}</span
        >
      </article>
    </div>

    <div v-else-if="section.type === 'skills'">
      <dl v-if="cv.skillGroups.length" class="skill-groups">
        <div v-for="(group, index) in cv.skillGroups" :key="index">
          <dt>{{ group.label }}</dt>
          <dd>{{ group.skills }}</dd>
        </div>
      </dl>
      <ul v-if="cv.skills.length" class="skill-list">
        <li v-for="skill in cv.skills" :key="skill">{{ skill }}</li>
      </ul>
    </div>

    <div v-else-if="section.type === 'projects'" class="project-list">
      <article v-for="item in cv.projects" :key="item.id">
        <div class="item-heading">
          <div>
            <h3 :contenteditable="!readOnly" @blur="updateValue(item, 'name', $event)">
              {{ item.name || 'Tên dự án' }}
            </h3>
            <p :contenteditable="!readOnly" @blur="updateValue(item, 'role', $event)">
              {{ item.role || 'Vai trò' }}
            </p>
          </div>
          <a v-if="item.link" :href="item.link" target="_blank" rel="noreferrer">Liên kết</a>
        </div>
        <p
          class="description"
          :contenteditable="!readOnly"
          @blur="updateValue(item, 'description', $event)"
        >
          {{ item.description || 'Mô tả dự án và kết quả đạt được.' }}
        </p>
      </article>
    </div>

    <ul v-else-if="section.type === 'certifications'" class="plain-list">
      <li v-for="certificate in cv.certifications" :key="certificate">{{ certificate }}</li>
    </ul>
    <ul v-else-if="section.type === 'highlights'" class="plain-list">
      <li v-for="(highlight, index) in cv.highlights" :key="index">{{ highlight }}</li>
    </ul>
  </section>
</template>

<style scoped>
.cv-section {
  margin-bottom: var(--cv-section-gap);
  break-inside: avoid;
}

.skill-groups {
  display: grid;
  gap: 0.4em;
  margin: 0;
}

.skill-groups > div {
  break-inside: avoid;
}

.skill-groups dt {
  display: inline;
  font-weight: 700;
}

.skill-groups dt::after {
  content: ': ';
}

.skill-groups dd {
  display: inline;
  margin: 0;
}

.skill-groups + .skill-list {
  margin-top: 0.6em;
}

.cv-section:last-child {
  margin-bottom: 0;
}

.cv-section--left {
  text-align: left;
}

.cv-section--center {
  text-align: center;
}

.cv-section--right {
  text-align: right;
}

h2 {
  margin: 0 0 0.75em;
  padding-bottom: 0.4em;
  color: var(--cv-primary);
  font-size: 1em;
  line-height: 1.2;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border-bottom: 1.5px solid color-mix(in srgb, var(--cv-primary) 65%, white);
}

h3,
h4,
p {
  margin: 0;
}

h3 {
  color: var(--cv-text);
  font-size: 1em;
  line-height: 1.3;
}

h4 {
  color: var(--cv-text);
  font-size: 0.95em;
  line-height: 1.3;
}

.experience-projects {
  margin-top: 0.8em;
  padding-inline-start: 1em;
  border-inline-start: 1px solid color-mix(in srgb, var(--cv-primary) 30%, white);
  overflow-wrap: anywhere;
}

.summary,
.description {
  white-space: pre-line;
}

.timeline,
.project-list {
  display: grid;
  gap: 1.05em;
}

.timeline-item,
.project-list article {
  break-inside: avoid;
}

.item-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1em;
}

.item-heading p,
.timeline-item > p:not(.description) {
  margin-top: 0.15em;
  color: var(--cv-primary);
  font-weight: 600;
}

.item-heading span,
.timeline-item > span,
.item-heading a {
  flex-shrink: 0;
  color: color-mix(in srgb, var(--cv-text) 62%, white);
  font-size: 0.78em;
  text-decoration: none;
}

.description {
  margin-top: 0.45em;
  color: color-mix(in srgb, var(--cv-text) 78%, white);
}

.skill-list,
.plain-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45em;
}

.cv-section--center .skill-list {
  justify-content: center;
}

.cv-section--right .skill-list {
  justify-content: flex-end;
}

.cv-section--center .item-heading,
.cv-section--right .item-heading {
  flex-direction: column;
  gap: 0.15em;
}

.cv-section--center .item-heading {
  align-items: center;
}

.cv-section--right .item-heading {
  align-items: flex-end;
}

.skill-list li {
  padding: 0.32em 0.65em;
  color: var(--cv-primary);
  font-size: 0.85em;
  font-weight: 600;
  background: color-mix(in srgb, var(--cv-primary) 10%, white);
  border-radius: 999px;
}

.plain-list {
  display: grid;
  gap: 0.45em;
}

.plain-list li {
  position: relative;
  padding-left: 1em;
}

.plain-list li::before {
  position: absolute;
  left: 0;
  color: var(--cv-primary);
  content: '•';
}

.cv-section--compact .item-heading {
  display: block;
}

.cv-section--compact .item-heading span {
  display: block;
  margin-top: 0.2em;
}

.cv-section--elegant h2 {
  position: relative;
  padding-bottom: 0.55em;
  font-size: 1.12em;
  font-style: italic;
  letter-spacing: 0.02em;
  text-transform: none;
  border-bottom: 0;
}

.cv-section--elegant h2::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 2.5em;
  height: 2px;
  background: var(--cv-primary);
  content: '';
}

.cv-section--elegant.cv-section--center h2::after {
  right: 0;
  margin: auto;
}

.cv-section--elegant.cv-section--right h2::after {
  right: 0;
  left: auto;
}

.cv-section--elegant:not(.cv-section--compact) .timeline {
  padding-left: 1em;
  border-left: 1px solid color-mix(in srgb, var(--cv-primary) 35%, white);
}

.cv-section--elegant .skill-list li {
  background: transparent;
  border: 1px solid color-mix(in srgb, var(--cv-primary) 32%, white);
  border-radius: 0.25em;
}

.cv-section--minimal h2 {
  color: var(--cv-text);
  font-size: 0.92em;
  letter-spacing: 0.08em;
  border-bottom-color: color-mix(in srgb, var(--cv-text) 35%, white);
}

.cv-section--minimal .skill-list li {
  padding: 0.22em 0.45em;
  color: var(--cv-text);
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 0.2em;
}

.cv-section--faang h2 {
  margin-bottom: 0.6em;
  padding-bottom: 0.3em;
  color: var(--cv-text);
  font-size: 0.95em;
  letter-spacing: 0.06em;
  border-bottom: 1px solid var(--cv-text);
}

@media print {
  .cv-section--faang,
  .cv-section--faang .timeline-item,
  .cv-section--faang .project-list article {
    break-inside: auto;
  }

  .cv-section--faang h2,
  .cv-section--faang .item-heading {
    break-inside: avoid;
    break-after: avoid;
  }

  .cv-section--faang .summary,
  .cv-section--faang .description {
    orphans: 3;
    widows: 3;
  }

  .cv-section--faang .timeline,
  .cv-section--faang .project-list {
    display: block;
  }

  .cv-section--faang .timeline-item + .timeline-item,
  .cv-section--faang .project-list article + article {
    margin-top: 0.8em;
  }
}

.cv-section--faang .timeline,
.cv-section--faang .project-list {
  gap: 0.8em;
}

.cv-section--faang .skill-list {
  gap: 0.35em 0.8em;
}

.cv-section--faang .skill-list li {
  padding: 0;
  color: var(--cv-text);
  font-size: 0.9em;
  background: transparent;
  border-radius: 0;
}

.cv-section--faang .skill-list li::before {
  margin-right: 0.4em;
  content: '•';
}

[contenteditable='true'] {
  border-radius: 0.12rem;
  outline: none;
}

[contenteditable='true']:hover,
[contenteditable='true']:focus {
  background: color-mix(in srgb, var(--cv-primary) 8%, white);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--cv-primary) 15%, white);
}
</style>
