import type { LocalizedText } from '../../data/portfolio';

export type AnimationCategory =
  | 'environment'
  | 'objects'
  | 'events'
  | 'character'
  | 'ui';

export interface AnimationItem {
  id: string;
  title: LocalizedText;
  category: AnimationCategory;
  description?: LocalizedText;
  project?: LocalizedText;
  video: string;
  poster?: string;
  aspectRatio?: '16 / 9' | '4 / 3';
}

export const animationItems: AnimationItem[] = [
  {
    id: 'garden-magic',
    title: { ru: 'Garden Magic', en: 'Garden Magic' },
    category: 'environment',
    description: {
      ru: 'Живая сцена сада со слоистым движением окружения.',
      en: 'A living garden scene with layered environmental motion.',
    },
    project: { ru: 'Зачарованный сад', en: 'Enchanted Garden' },
    video: '/videos/showreel/garden-magic.webm',
    poster: '/videos/showreel/garden-magic.webp',
  },
  {
    id: 'playful-mechanisms',
    title: { ru: 'Playful Mechanisms', en: 'Playful Mechanisms' },
    category: 'objects',
    description: {
      ru: 'Интерактивные пропсы и механическое движение для игровой сцены.',
      en: 'Interactive props and mechanical movement for a game scene.',
    },
    project: { ru: 'Мастерская', en: 'Workshop' },
    video: '/videos/works/mechanisms.webm',
    poster: '/videos/works/mechanisms.webp',
  },
  {
    id: 'reward-moment',
    title: { ru: 'Момент награды', en: 'Reward Moment' },
    category: 'events',
    description: {
      ru: 'Праздничная анимация события с выразительной кульминацией.',
      en: 'A celebratory event animation with a clear visual payoff.',
    },
    project: { ru: 'Игровые события', en: 'Game Events' },
    video: '/videos/solo-animations/reward-moment.webm',
    poster: '/images/solo-animations/reward-moment.webp',
  },
  {
    id: 'character-idle',
    title: { ru: 'Idle персонажа', en: 'Character Idle' },
    category: 'character',
    description: {
      ru: 'Лёгкий зацикленный idle, придающий персонажу характер.',
      en: 'A subtle looping idle designed to give a character personality.',
    },
    project: { ru: 'Набор персонажа', en: 'Character Set' },
    video: '/videos/solo-animations/character-idle.webm',
    poster: '/images/solo-animations/character-idle.webp',
    aspectRatio: '4 / 3',
  },
  {
    id: 'ui-feedback',
    title: { ru: 'Отклик интерфейса', en: 'UI Feedback' },
    category: 'ui',
    description: {
      ru: 'Краткая анимированная реакция для игрового интерфейса.',
      en: 'A concise animated response for an in-game interface.',
    },
    project: { ru: 'Анимация интерфейса', en: 'Interface Motion' },
    video: '/videos/solo-animations/ui-feedback.webm',
    poster: '/images/solo-animations/ui-feedback.webp',
  },
];
