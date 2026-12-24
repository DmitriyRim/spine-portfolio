export interface LocalizedText {
  ru: string;
  en: string;
}

export interface ProcessStep {
  id: string;
  number: string;
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const site: {
  email?: string;
  linkedin?: string;
  recommendationUrl?: string;
} = {
  email: "mideayaa@gmail.com",
  linkedin: "https://www.linkedin.com/in/natalia-krainova-38236741a/",
};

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
