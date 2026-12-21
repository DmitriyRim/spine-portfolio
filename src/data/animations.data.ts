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
];
