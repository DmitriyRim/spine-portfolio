export interface LocalizedText {
  ru: string;
  en: string;
}

export interface ExperienceItem {
  id: string;
  title: LocalizedText;
  period: LocalizedText;
  description: LocalizedText;
}

export interface ProcessStep {
  id: string;
  number: string;
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ContactLink {
  id: string;
  label: string;
  href: string;
  icon?: string;
  external?: boolean;
}

export const site = {
  email: "hello@example.com",
  linkedin: "https://www.linkedin.com/",
  artstation: "https://www.artstation.com/",
  behance: "https://www.behance.net/",
} as const;

export const skillItems: LocalizedText[] = [
  { ru: "Spine 2D", en: "Spine 2D" },
  { ru: "Риггинг и скиннинг", en: "Rigging & Skinning" },
  { ru: "Деформация сетки", en: "Mesh Deformation" },
  { ru: "Принципы анимации", en: "Animation Principles" },
  { ru: "Анимация персонажей", en: "Character Animation" },
  { ru: "Бой и геймплей", en: "Combat & Gameplay" },
  { ru: "2D VFX", en: "2D VFX" },
  { ru: "Оптимизация", en: "Optimization" },
];

export const toolItems: string[] = [
  "Spine",
  "Unity",
  "Photoshop",
  "Aseprite",
  "After Effects",
];

export const experience: ExperienceItem[] = [
  {
    id: "game-studio",
    title: {
      ru: "Game Studio / 2D Animator",
      en: "Game Studio / 2D Animator",
    },
    period: { ru: "2023 — настоящее время", en: "2023 — present" },
    description: {
      ru: "Персонажная анимация, игровые состояния, эффекты и подготовка ригов для интеграции.",
      en: "Character animation, gameplay states, effects, and rig preparation for integration.",
    },
  },
  {
    id: "indie-projects",
    title: {
      ru: "Indie Projects / Animator",
      en: "Indie Projects / Animator",
    },
    period: { ru: "2021 — 2023", en: "2021 — 2023" },
    description: {
      ru: "Создание циклов движения, простых ригов и анимационных наборов для 2D-проектов.",
      en: "Creating movement loops, simple rigs, and animation sets for 2D projects.",
    },
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: "analysis",
    number: "01",
    icon: "⌕",
    title: { ru: "Анализ", en: "Analysis" },
    description: {
      ru: "Изучаю задачу, референсы и технические ограничения.",
      en: "I study the task, references, and technical constraints.",
    },
  },
  {
    id: "creation",
    number: "02",
    icon: "✎",
    title: { ru: "Создание", en: "Creation" },
    description: {
      ru: "Настраиваю риг и прорабатываю тайминг и движение.",
      en: "I set up the rig and work through timing and movement.",
    },
  },
  {
    id: "polish",
    number: "03",
    icon: "✓",
    title: { ru: "Полировка", en: "Polish" },
    description: {
      ru: "Проверяю читаемость, плавность и готовность к интеграции.",
      en: "I check readability, smoothness, and integration readiness.",
    },
  },
];

export const contacts: ContactLink[] = [
  {
    id: "email",
    label: site.email,
    href: `mailto:${site.email}`,
    icon: "✉",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: site.linkedin,
    external: true,
  },
  {
    id: "artstation",
    label: "ArtStation",
    href: site.artstation,
    external: true,
  },
  {
    id: "behance",
    label: "Behance",
    href: site.behance,
    external: true,
  },
];
