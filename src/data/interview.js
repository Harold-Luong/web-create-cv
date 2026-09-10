import guide from '../../INTERVIEW_PREP.md?raw'
import answers from '../../INTERVIEW_ANSWERS.md?raw'
import guideUrl from '../../INTERVIEW_PREP.md?url'
import answersUrl from '../../INTERVIEW_ANSWERS.md?url'
import { getQuestions, splitDocument } from '@/utils/studyMarkdown'

export const interviewDocuments = {
  guide: { ...splitDocument(guide), url: guideUrl, filename: 'INTERVIEW_PREP.md' },
  answers: { ...splitDocument(answers), url: answersUrl, filename: 'INTERVIEW_ANSWERS.md' },
}

export const interviewQuestions = interviewDocuments.answers.sections.flatMap(getQuestions)
export const practiceStorageKey = 'web-create-cv:interview-practice'

export function normalizePractice(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  const result = {}
  for (const question of interviewQuestions) {
    const entry = value[question.id]
    if (!entry || typeof entry !== 'object') continue
    result[question.id] = {
      note: typeof entry.note === 'string' ? entry.note.slice(0, 12000) : '',
      score:
        Number.isInteger(entry.score) && entry.score >= 0 && entry.score <= 3 ? entry.score : null,
    }
  }
  return result
}
