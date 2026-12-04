import type { MediaItem } from "./media";
import { showreels } from "./showreels.data";

const BASE = import.meta.env.BASE_URL;
export const animationItems: MediaItem[] = [
  ...showreels,
  {
    id: "garden-magic",
    title: { ru: "Garden Magic", en: "Garden Magic" },
    category: "environment",
    description: {
      ru: "Живая сцена сада со слоистым движением окружения.",
      en: "A living garden scene with layered environmental motion.",
    },
    project: { ru: "Зачарованный сад", en: "Enchanted Garden" },
    previewVideo: `${BASE}videos/works/garden-magic-preview.mp4`,
    video: `${BASE}videos/works/garden-magic-full.mp4`,
    poster: `${BASE}videos/works/garden-magic.webp`,
  },
  {
    id: "playful-mechanisms",
    title: { ru: "Playful Mechanisms", en: "Playful Mechanisms" },
    category: "objects",
    description: {
      ru: "Интерактивные пропсы и механическое движение для игровой сцены.",
      en: "Interactive props and mechanical movement for a game scene.",
    },
    project: { ru: "Мастерская", en: "Workshop" },
    video: `${BASE}videos/works/mechanisms.webm`,
    poster: `${BASE}videos/works/mechanisms.webp`,
  },
  {
    id: "reward-moment",
    title: { ru: "Момент награды", en: "Reward Moment" },
    category: "events",
    description: {
      ru: "Праздничная анимация события с выразительной кульминацией.",
      en: "A celebratory event animation with a clear visual payoff.",
    },
    project: { ru: "Игровые события", en: "Game Events" },
    video: `${BASE}videos/reward-moment.webm`,
    poster: `${BASE}videos/reward-moment.webp`,
  },
  {
    id: "character-idle",
    title: { ru: "Idle персонажа", en: "Character Idle" },
    category: "character",
    description: {
      ru: "Лёгкий зацикленный idle, придающий персонажу характер.",
      en: "A subtle looping idle designed to give a character personality.",
    },
    project: { ru: "Набор персонажа", en: "Character Set" },
    video: `${BASE}videos/character-idle.webm`,
    poster: `${BASE}videos/character-idle.webp`,
    aspectRatio: "4 / 3",
  },
  {
    id: "ui-feedback",
    title: { ru: "Отклик интерфейса", en: "UI Feedback" },
    category: "ui",
    description: {
      ru: "Краткая анимированная реакция для игрового интерфейса.",
      en: "A concise animated response for an in-game interface.",
    },
    project: { ru: "Анимация интерфейса", en: "Interface Motion" },
    video: `${BASE}videos/ui-feedback.webm`,
    poster: `${BASE}videos/ui-feedback.webp`,
  },
];
