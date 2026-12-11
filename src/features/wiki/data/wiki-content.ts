import type { GameContent, WikiCategory } from "../types";

const CONTENT_BASE = "/wikis/cs2/content";

const contentFiles = [
  "weapons.json",
  "maps.json",
  "ranks.json",
  "guides.json",
] as const;

let contentCache: GameContent[] | null = null;

async function loadFile(file: string): Promise<GameContent[]> {
  const response = await fetch(`${CONTENT_BASE}/${file}`);

  if (!response.ok) {
    throw new Error(`Failed to load ${file}: ${response.status}`);
  }

  return (await response.json()) as GameContent[];
}

export async function getAllContent(): Promise<GameContent[]> {
  if (contentCache) {
    return contentCache;
  }

  const results = await Promise.all(contentFiles.map(loadFile));
  contentCache = results.flat();

  return contentCache;
}

export async function getContentByCategory(
  category: WikiCategory
): Promise<GameContent[]> {
  const content = await getAllContent();

  return content.filter((item) => item.category === category);
}

export async function getContentById(
  id: string
): Promise<GameContent | undefined> {
  const content = await getAllContent();

  return content.find((item) => item.id === id);
}

export async function searchContent(
  query: string
): Promise<GameContent[]> {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  const content = await getAllContent();

  return content.filter((item) => {
    const searchableValues = [
      item.title.en,
      item.title.fa,
      item.description.en,
      item.description.fa,
      item.category,
      ...item.tags,
    ];

    return searchableValues.some((value) =>
      value.toLocaleLowerCase().includes(normalizedQuery)
    );
  });
}

export function getContentImagePath(
  image?: string | null
): string | undefined {
  if (!image) {
    return undefined;
  }

  return `/wikis/cs2/${image}`;
}
