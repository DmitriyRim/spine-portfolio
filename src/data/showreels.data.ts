import type { MediaItem } from "./media";

const BASE = import.meta.env.BASE_URL;

export const showreels: MediaItem[] = [
  {
    id: "environment-01",
    title: { ru: "Эвент", en: "Event" },
    description: {
      ru: "Атмосферные локации, фоновые циклы и повествование через окружение.",
      en: "Atmospheric locations, ambient loops, and environmental storytelling.",
    },
    category: "environment",
    previewVideo: `${BASE}videos/showreel/showreel_final.mp4`,
    video: `${BASE}videos/showreel/showreel_final.mp4`,
    duration: "00:18",
    year: 2026,
  },
  {
    id: "gameplay-01",
    title: {
      ru: "Иконки",
      en: "Icons",
    },
    description: {
      ru: "Игровая обратная связь, награды, реакции и анимация событий.",
      en: "Gameplay feedback, rewards, reactions, and event animation.",
    },
    category: "gameplay",
    previewVideo: `${BASE}videos/showreel/showreel_icon.mp4`,
    video: `${BASE}videos/showreel/showreel_icon.mp4`,
    duration: "00:16",
    year: 2026,
  },
  {
    id: "ui-01",
    title: { ru: "UI и специальные анимации", en: "UI & Special Animations" },
    description: {
      ru: "Анимация интерфейса, переходы, подсветки и специальные эффекты.",
      en: "Interface motion, transitions, highlights, and special effects.",
    },
    category: "ui",
    previewVideo: `${BASE}videos/showreel/showreel_core_preview_v2.mp4`,
    video: `${BASE}videos/showreel/showreel_core_preview_v2.mp4`,
    duration: "00:14",
    year: 2026,
  },
];
