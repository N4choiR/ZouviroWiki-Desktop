export interface LocalizedText {
  en: string;
  fa: string;
}

export interface GameContent {
  id: string;
  category: string;
  title: LocalizedText;
  description: LocalizedText;
  image?: string | null;
  tags: string[];
  fields: Record<string, string>;
}

export type WikiCategory = "map" | "weapon" | "rank" | "guide";

export interface WikiCategoryInfo {
  id: WikiCategory;
  title: string;
  description: string;
}
