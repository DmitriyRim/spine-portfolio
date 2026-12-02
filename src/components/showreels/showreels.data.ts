import type { LocalizedText } from '../../data/portfolio'

export type ShowreelCategory = 'environment' | 'objects' | 'gameplay' | 'ui'

export interface Showreel {
  id: string
  title: LocalizedText
  description: LocalizedText
  category: ShowreelCategory
  thumbnail: string
  previewVideo?: string
  fullVideo: string
  duration?: string
  year?: number
  creators?: string
}

export const showreels: Showreel[] = [
  {
    id: 'environment-01',
    title: { ru: 'Эвент', en: 'Event' },
    description: {
      ru: 'Атмосферные локации, фоновые циклы и повествование через окружение.',
      en: 'Atmospheric locations, ambient loops, and environmental storytelling.',
    },
    category: 'environment',
    thumbnail: '/videos/showreel/showreel_final.mp4',
    previewVideo: '/videos/showreel/showreel_final.mp4',
    fullVideo: '/videos/showreel/showreel_final.mp4',
    duration: '00:18',
    year: 2026,
  },
  {
    id: 'gameplay-01',
    title: {
      ru: 'Иконки',
      en: 'Icons',
    },
    description: {
      ru: 'Игровая обратная связь, награды, реакции и анимация событий.',
      en: 'Gameplay feedback, rewards, reactions, and event animation.',
    },
    category: 'gameplay',
    thumbnail: '/images/showreels/showreel_icon.mp4',
    previewVideo: '/videos/showreel/showreel_icon.mp4',
    fullVideo: '/videos/showreel/showreel_icon.mp4',
    duration: '00:16',
    year: 2026,
  },
  {
    id: 'ui-01',
    title: { ru: 'UI и специальные анимации', en: 'UI & Special Animations' },
    description: {
      ru: 'Анимация интерфейса, переходы, подсветки и специальные эффекты.',
      en: 'Interface motion, transitions, highlights, and special effects.',
    },
    category: 'ui',
    thumbnail: '/images/showreels/ui.webp',
    previewVideo: '/videos/showreel/ui-preview.webm',
    fullVideo: '/videos/showreel/ui.webm',
    duration: '00:14',
    year: 2026,
  },
]
