// A deliberately small renderer for the bundled study documents. Raw HTML is always escaped.
const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

export const searchableText = (value) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
    .replaceAll('Đ', 'D')
    .toLowerCase()

export const headingId = (title) =>
  searchableText(title)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export function inlineMarkdown(value) {
  const pattern = /`([^`]+)`|\*\*(.+?)\*\*|\[([^\]]+)\]\(([^\s)]+)\)/g
  let result = ''
  let offset = 0
  for (const match of value.matchAll(pattern)) {
    result += escapeHtml(value.slice(offset, match.index))
    const [, code, bold, label, url] = match
    if (code !== undefined) result += `<code>${escapeHtml(code)}</code>`
    else if (bold !== undefined) result += `<strong>${escapeHtml(bold)}</strong>`
    else if (/^https?:\/\//i.test(url) || /^\/(?!\/)/.test(url) || url.startsWith('#')) {
      result += `<a href="${escapeHtml(url)}"${/^https?:/i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${escapeHtml(label)}</a>`
    } else result += escapeHtml(label)
    offset = match.index + match[0].length
  }
  return result + escapeHtml(value.slice(offset))
}

function tableCells(line) {
  const cells = []
  let current = ''
  let code = false
  for (let index = 0; index < line.length; index++) {
    const character = line[index]
    if (character === '\\' && line[index + 1] === '|') {
      current += '|'
      index++
    } else if (character === '|' && !code) {
      cells.push(current.trim())
      current = ''
    } else {
      if (character === '`') code = !code
      current += character
    }
  }
  cells.push(current.trim())
  return cells.slice(
    line.trimStart().startsWith('|') ? 1 : 0,
    line.trimEnd().endsWith('|') ? -1 : undefined,
  )
}

function linearFlow(code) {
  const lines = code.trim().split('\n')
  if (lines.shift()?.trim() !== 'flowchart TD') return null
  const nodes = new Map()
  let previousEnd = null
  for (const line of lines) {
    const edge = line.trim().match(/^(\w+)(?:\[([^\]]+)\])? --> (\w+)\[([^\]]+)\]$/)
    if (!edge || (previousEnd !== null && edge[1] !== previousEnd)) return null
    if (edge[2]) nodes.set(edge[1], edge[2])
    if (!nodes.has(edge[1]) || nodes.has(edge[3])) return null
    nodes.set(edge[3], edge[4])
    previousEnd = edge[3]
  }
  return `<ol class="study-flow" aria-label="Luồng xử lý">${[...nodes.values()].map((label) => `<li>${escapeHtml(label)}</li>`).join('')}</ol>`
}

export function renderMarkdown(markdown) {
  const lines = markdown.replaceAll('\r', '').split('\n')
  const output = []
  let index = 0
  const startsBlock = (line) => /^(#{1,6} |```|> ?|\|)|^\s*(?:- |\d+\. )/.test(line)
  while (index < lines.length) {
    const line = lines[index]
    if (!line.trim()) {
      index++
      continue
    }
    if (line.startsWith('```')) {
      const language = line.slice(3).trim()
      const code = []
      index++
      while (index < lines.length && !lines[index].startsWith('```')) code.push(lines[index++])
      index++
      const content = code.join('\n')
      output.push(
        (language === 'mermaid' && linearFlow(content)) ||
          `<pre aria-label="Code ${escapeHtml(language)}"><code>${escapeHtml(content)}</code></pre>`,
      )
      continue
    }
    const heading = line.match(/^(#{1,6}) (.+)$/)
    if (heading) {
      const level = Math.max(2, heading[1].length)
      output.push(
        `<h${level} id="${headingId(heading[2])}">${inlineMarkdown(heading[2])}</h${level}>`,
      )
      index++
      continue
    }
    if (line.startsWith('|') && /^\|[\s:|-]+\|\s*$/.test(lines[index + 1] || '')) {
      const headers = tableCells(line)
      index += 2
      const rows = []
      while (index < lines.length && lines[index].startsWith('|'))
        rows.push(tableCells(lines[index++]))
      output.push(
        `<div class="study-table" tabindex="0" role="region" aria-label="Bảng kiến thức"><table><thead><tr>${headers.map((cell) => `<th scope="col">${inlineMarkdown(cell)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${inlineMarkdown(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
      )
      continue
    }
    if (/^\s*(?:- |\d+\. )/.test(line)) {
      const ordered = /^\s*\d+\. /.test(line)
      const pattern = ordered ? /^\s*\d+\. / : /^\s*- /
      const items = []
      while (index < lines.length && pattern.test(lines[index])) {
        const item = lines[index++].replace(pattern, '')
        const task = item.match(/^\[([ xX])\] (.*)$/)
        items.push(
          `<li>${task ? `<span aria-label="${task[1] === ' ' ? 'Cần ôn' : 'Đã ôn'}">${task[1] === ' ' ? '□' : '☑'}</span> ${inlineMarkdown(task[2])}` : inlineMarkdown(item)}</li>`,
        )
      }
      output.push(`<${ordered ? 'ol' : 'ul'}>${items.join('')}</${ordered ? 'ol' : 'ul'}>`)
      continue
    }
    if (line.startsWith('>')) {
      const quote = []
      while (index < lines.length && lines[index].startsWith('>'))
        quote.push(lines[index++].replace(/^> ?/, ''))
      output.push(`<blockquote><p>${inlineMarkdown(quote.join(' '))}</p></blockquote>`)
      continue
    }
    const paragraph = [line]
    index++
    while (index < lines.length && lines[index].trim() && !startsBlock(lines[index]))
      paragraph.push(lines[index++])
    output.push(`<p>${inlineMarkdown(paragraph.join(' '))}</p>`)
  }
  return output.join('\n')
}

export function splitDocument(markdown) {
  const sections = []
  const introduction = []
  let current = null
  let fenced = false
  for (const line of markdown.replaceAll('\r', '').split('\n')) {
    if (line.startsWith('```')) fenced = !fenced
    if (!fenced && line.startsWith('## ')) {
      current = { id: headingId(line.slice(3)), title: line.slice(3), lines: [] }
      sections.push(current)
    } else if (current) current.lines.push(line)
    else if (!line.startsWith('# ')) introduction.push(line)
  }
  return {
    introduction: introduction.join('\n'),
    sections: sections.map(({ lines, ...section }) => ({
      ...section,
      markdown: lines.join('\n').trim(),
    })),
  }
}

export function getQuestions(section) {
  const questions = []
  let current = null
  let fenced = false
  for (const line of section.markdown.split('\n')) {
    if (line.startsWith('```')) fenced = !fenced
    if (!fenced && line.startsWith('### ')) {
      current = { id: `${section.id}-${headingId(line.slice(4))}`, title: line.slice(4), lines: [] }
      questions.push(current)
    } else if (current) current.lines.push(line)
  }
  return questions.map(({ lines, ...question }) => ({
    ...question,
    markdown: lines.join('\n').trim(),
  }))
}
