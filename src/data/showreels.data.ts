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
    previewVideo: `${BASE}videos/showreel/showreel_final.mp4`,
    video: `${BASE}videos/showreel/showreel_final.mp4`,
    duration: "00:18",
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
    previewVideo: `${BASE}videos/showreel/showreel_icon.mp4`,
    video: `${BASE}videos/showreel/showreel_icon.mp4`,
    duration: "00:16",
    year: 2026,
  },
  {
    id: "сore-01",
    title: {
      ru: "Анимация игровых механик",
      en: "Core Gameplay Animation",
    },
    description: {
      ru: "Анимация объектов игрового поля, трансформаций и специальных игровых механик. Разрушение, активация, взаимодействие объектов и визуальные эффекты в Spine.",
      en: "Animation of game board items, transformations, and special gameplay mechanics. Destruction, activation, object interactions, and visual effects created in Spine.",
    },
    category: "gameplay",
    previewVideo: `${BASE}videos/showreel/showreel_core_preview_v2.mp4`,
    video: `${BASE}videos/showreel/showreel_core_preview_v2.mp4`,
    duration: "00:14",
    year: 2026,
  },
  {
    id: "ui-01",
    title: {
      ru: "UI и специальные анимации",
      en: "UI & Special Animations"
    },
    description: {
      ru: "Анимация игровых интерфейсов, персонажей и наградных механик. Выразительные Action-анимации, циклические Idle, сложные трансформации и специальные визуальные эффекты в Spine.",
      en: "Animation of game interfaces, characters, and reward mechanics. Expressive action animations, idle loops, complex transformations, and special visual effects created in Spine."
    },
    category: "ui",
    previewVideo: `${BASE}videos/showreel/showreel_Special_Animations.mp4`,
    video: `${BASE}videos/showreel/showreel_Special_Animations.mp4`,
    duration: "00:14",
    year: 2026,
  },
  {
    id: "meta-01",
    title: {
      ru: "Мета-анимации — после обновления",
      en: "Meta Rooms — After Renovation"
    },
    description: {
      ru: "Анимация обновлённых игровых локаций и интерактивных объектов окружения. Органические и механические движения, атмосферные эффекты, выразительные Action-анимации и циклические Idle в Spine.",
      en: "Animation of renovated game environments and interactive objects. Organic and mechanical motion, atmospheric effects, expressive action animations, and idle loops created in Spine."
    },
    category: "meta",
    previewVideo: `${BASE}videos/showreel/showreel_meta_after_final_1080p60.mp4`,
    video: `${BASE}videos/showreel/showreel_meta_after_final_1080p60.mp4`,
    duration: "00:14",
    year: 2026,
  },
  {
    id: "meta-02",
    title: {
      ru: "Мета-анимации — до обновления",
      en: "Meta Rooms — Before Renovation"
    },
    description: {
  ru: "Комплексная анимация интерактивного окружения мета-комнат. Очистка и восстановление объектов, сложные деформации, трансформации и специальные визуальные эффекты в Spine.",
  en: "Complex animation of interactive meta-room environments. Object cleaning and restoration, advanced deformations, transformations, and special visual effects created in Spine."
    },
    category: "meta",
    previewVideo: `${BASE}videos/showreel/showreel_meta_before_final_1080p60.mp4`,
    video: `${BASE}videos/showreel/showreel_meta_before_final_1080p60.mp4`,
    duration: "00:14",
    year: 2026,
  },
];
