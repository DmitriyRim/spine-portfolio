import type { LocalizedText } from "./portfolio";

export type MediaCategory =
  | "environment"
  | "objects"
  | "gameplay"
  | "events"
  | "character"
  | "ui"
  | "icons"
  | "meta";

export interface MediaItem {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  category: MediaCategory;
  project?: LocalizedText;
  poster?: string;
  previewVideo?: string;
  video: string;
  duration?: string;
  year?: number;
  creators?: string;
  aspectRatio?: "16 / 9" | "4 / 3";
}
