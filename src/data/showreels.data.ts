import type { MediaItem } from "./media";

const BASE = import.meta.env.BASE_URL;

export const showreels: MediaItem[] = [
  {
    id: "events-01",
    title: {
      ru: "Анимация игровых событий",
      en: "Game Event Animations",
    },
    description: {
      ru: "Комплексная анимация игровых событий, персонажей, интерактивных элементов и наградных механик. Сложные риги, органические деформации и визуальные эффекты.",
      en: "Complex game event animations featuring characters, interactive elements, and reward mechanics. Advanced rigging, organic deformations, and visual effects.",
    },
    category: "events",
    poster: `${BASE}videos/showreel/events-01-poster.webp`,
    previewVideo: `${BASE}videos/showreel/events-01-preview.mp4`,
    video: `${BASE}videos/showreel/events-01-full.mp4`,
    duration: "00:35",
    year: 2026,
  },
  {
    id: "gameplay-01",
    title: {
      ru: "Анимация токенов и иконок",
      en: "Tokens & Icons Animation",
    },
    description: {
      ru: "Анимация игровых токенов, бонусов и мета-иконок. Псевдо-3D вращение, объёмные деформации, циклические анимации и сложные Action-анимации.",
      en: "Animation of game tokens, boosters, and meta-game icons. Pseudo-3D rotation, volumetric deformations, seamless loops, and complex action animations.",
    },
    category: "icons",
    poster: `${BASE}videos/showreel/gameplay-01-poster.webp`,
    previewVideo: `${BASE}videos/showreel/gameplay-01-preview.mp4`,
    video: `${BASE}videos/showreel/gameplay-01-full.mp4`,
    duration: "00:38",
    year: 2026,
  },
  {
    id: "core-01",
    title: {
      ru: "Анимация игровых механик",
      en: "Core Gameplay Animation",
    },
    description: {
      ru: "Анимация объектов игрового поля, трансформаций и специальных игровых механик. Разрушение, активация, взаимодействие объектов и визуальные эффекты в Spine.",
      en: "Animation of game board items, transformations, and special gameplay mechanics. Destruction, activation, object interactions, and visual effects created in Spine.",
    },
    category: "gameplay",
    poster: `${BASE}videos/showreel/core-01-poster.webp`,
    previewVideo: `${BASE}videos/showreel/core-01-preview.mp4`,
    video: `${BASE}videos/showreel/core-01-full.mp4`,
    duration: "00:27",
    year: 2026,
  },
  {
    id: "ui-01",
    title: {
      ru: "UI и специальные анимации",
      en: "UI & Special Animations",
    },
    description: {
      ru: "Анимация игровых интерфейсов, персонажей и наградных механик. Выразительные Action-анимации, циклические Idle, сложные трансформации и специальные визуальные эффекты в Spine.",
      en: "Animation of game interfaces, characters, and reward mechanics. Expressive action animations, idle loops, complex transformations, and special visual effects created in Spine.",
    },
    category: "ui",
    poster: `${BASE}videos/showreel/ui-01-poster.webp`,
    previewVideo: `${BASE}videos/showreel/ui-01-preview.mp4`,
    video: `${BASE}videos/showreel/ui-01-full.mp4`,
    duration: "00:33",
    year: 2026,
  },
  {
    id: "meta-01",
    title: {
      ru: "Мета-анимации — после обновления",
      en: "Meta Rooms — After Renovation",
    },
    description: {
      ru: "Анимация обновлённых игровых локаций и интерактивных объектов окружения. Органические и механические движения, атмосферные эффекты, выразительные Action-анимации и циклические Idle в Spine.",
      en: "Animation of renovated game environments and interactive objects. Organic and mechanical motion, atmospheric effects, expressive action animations, and idle loops created in Spine.",
    },
    category: "meta",
    poster: `${BASE}videos/showreel/meta-01-poster.webp`,
    previewVideo: `${BASE}videos/showreel/meta-01-preview.mp4`,
    video: `${BASE}videos/showreel/meta-01-full.mp4`,
    duration: "00:28",
    year: 2026,
  },
  {
    id: "meta-02",
    title: {
      ru: "Мета-анимации — до обновления",
      en: "Meta Rooms — Before Renovation",
    },
    description: {
      ru: "Комплексная анимация интерактивного окружения мета-комнат. Очистка и восстановление объектов, сложные деформации, трансформации и специальные визуальные эффекты в Spine.",
      en: "Complex animation of interactive meta-room environments. Object cleaning and restoration, advanced deformations, transformations, and special visual effects created in Spine.",
    },
    category: "meta",
    poster: `${BASE}videos/showreel/meta-02-poster.webp`,
    previewVideo: `${BASE}videos/showreel/meta-02-preview.mp4`,
    video: `${BASE}videos/showreel/meta-02-full.mp4`,
    duration: "00:26",
    year: 2026,
  },
];
