import projectAurora from '../assets/project-aurora.jpg'
import projectCozy from '../assets/project-cozy.jpg'
import projectShadow from '../assets/project-shadow.jpg'

export interface LocalizedText {
  ru: string
  en: string
}

export type MotionKind = 'idle' | 'move' | 'combat' | 'fx'

export interface Project {
  id: string
  title: LocalizedText
  category: LocalizedText
  tag: string
  image: string
  label: LocalizedText
}

export interface MotionFrame {
  id: string
  kind: MotionKind
  figure: string
  label: LocalizedText
}

export interface ExperienceItem {
  id: string
  title: LocalizedText
  period: LocalizedText
  description: LocalizedText
}

export interface ProcessStep {
  id: string
  number: string
  icon: string
  title: LocalizedText
  description: LocalizedText
}

export interface ContactLink {
  id: string
  label: string
  href: string
  icon?: string
  external?: boolean
}

export const site = {
  email: 'hello@example.com',
  linkedin: 'https://www.linkedin.com/',
  artstation: 'https://www.artstation.com/',
  behance: 'https://www.behance.net/',
} as const

export const projects: Project[] = [
  {
    id: 'aurora',
    title: { ru: 'Project Aurora', en: 'Project Aurora' },
    category: {
      ru: 'Анимация персонажа и эффектов',
      en: 'Character & FX animation',
    },
    tag: 'Spine 2D',
    image: projectAurora,
    label: { ru: 'Aurora', en: 'Aurora' },
  },
  {
    id: 'shadow-path',
    title: { ru: 'Shadow Path', en: 'Shadow Path' },
    category: {
      ru: 'Боевая анимация',
      en: 'Combat animation',
    },
    tag: 'Spine 2D',
    image: projectShadow,
    label: { ru: 'Shadow Path', en: 'Shadow Path' },
  },
  {
    id: 'cozy-tales',
    title: { ru: 'Cozy Tales', en: 'Cozy Tales' },
    category: {
      ru: 'Анимация персонажа',
      en: 'Character animation',
    },
    tag: 'Spine 2D',
    image: projectCozy,
    label: { ru: 'Cozy Tales', en: 'Cozy Tales' },
  },
]

export const motionFrames: MotionFrame[] = [
  {
    id: 'idle-1',
    kind: 'idle',
    figure: '🦊',
    label: { ru: 'Idle — цикл 1', en: 'Idle — loop 1' },
  },
  {
    id: 'idle-2',
    kind: 'idle',
    figure: '🦊',
    label: { ru: 'Idle — цикл 2', en: 'Idle — loop 2' },
  },
  {
    id: 'move-1',
    kind: 'move',
    figure: '🦊',
    label: { ru: 'Move — цикл 1', en: 'Move — loop 1' },
  },
  {
    id: 'move-2',
    kind: 'move',
    figure: '🦊',
    label: { ru: 'Move — цикл 2', en: 'Move — loop 2' },
  },
  {
    id: 'combat-1',
    kind: 'combat',
    figure: '🦊',
    label: { ru: 'Combat — цикл 1', en: 'Combat — loop 1' },
  },
  {
    id: 'combat-2',
    kind: 'combat',
    figure: '🦊',
    label: { ru: 'Combat — цикл 2', en: 'Combat — loop 2' },
  },
  {
    id: 'fx-1',
    kind: 'fx',
    figure: '✨',
    label: { ru: 'FX — эффект 1', en: 'FX — effect 1' },
  },
  {
    id: 'fx-2',
    kind: 'fx',
    figure: '✨',
    label: { ru: 'FX — эффект 2', en: 'FX — effect 2' },
  },
]

export const skillItems: LocalizedText[] = [
  { ru: 'Spine 2D', en: 'Spine 2D' },
  { ru: 'Риггинг и скиннинг', en: 'Rigging & Skinning' },
  { ru: 'Деформация сетки', en: 'Mesh Deformation' },
  { ru: 'Принципы анимации', en: 'Animation Principles' },
  { ru: 'Анимация персонажей', en: 'Character Animation' },
  { ru: 'Бой и геймплей', en: 'Combat & Gameplay' },
  { ru: '2D VFX', en: '2D VFX' },
  { ru: 'Оптимизация', en: 'Optimization' },
]

export const toolItems: string[] = [
  'Spine',
  'Unity',
  'Photoshop',
  'Aseprite',
  'After Effects',
]

export const experience: ExperienceItem[] = [
  {
    id: 'game-studio',
    title: {
      ru: 'Game Studio / 2D Animator',
      en: 'Game Studio / 2D Animator',
    },
    period: { ru: '2023 — настоящее время', en: '2023 — present' },
    description: {
      ru: 'Персонажная анимация, игровые состояния, эффекты и подготовка ригов для интеграции.',
      en: 'Character animation, gameplay states, effects, and rig preparation for integration.',
    },
  },
  {
    id: 'indie-projects',
    title: {
      ru: 'Indie Projects / Animator',
      en: 'Indie Projects / Animator',
    },
    period: { ru: '2021 — 2023', en: '2021 — 2023' },
    description: {
      ru: 'Создание циклов движения, простых ригов и анимационных наборов для 2D-проектов.',
      en: 'Creating movement loops, simple rigs, and animation sets for 2D projects.',
    },
  },
]

export const processSteps: ProcessStep[] = [
  {
    id: 'analysis',
    number: '01',
    icon: '⌕',
    title: { ru: 'Анализ', en: 'Analysis' },
    description: {
      ru: 'Изучаю задачу, референсы и технические ограничения.',
      en: 'I study the task, references, and technical constraints.',
    },
  },
  {
    id: 'creation',
    number: '02',
    icon: '✎',
    title: { ru: 'Создание', en: 'Creation' },
    description: {
      ru: 'Настраиваю риг и прорабатываю тайминг и движение.',
      en: 'I set up the rig and work through timing and movement.',
    },
  },
  {
    id: 'polish',
    number: '03',
    icon: '✓',
    title: { ru: 'Полировка', en: 'Polish' },
    description: {
      ru: 'Проверяю читаемость, плавность и готовность к интеграции.',
      en: 'I check readability, smoothness, and integration readiness.',
    },
  },
]

export const contacts: ContactLink[] = [
  {
    id: 'email',
    label: site.email,
    href: `mailto:${site.email}`,
    icon: '✉',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: site.linkedin,
    external: true,
  },
  {
    id: 'artstation',
    label: 'ArtStation',
    href: site.artstation,
    external: true,
  },
  {
    id: 'behance',
    label: 'Behance',
    href: site.behance,
    external: true,
  },
]
