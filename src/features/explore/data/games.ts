import counterStrikeImage from "../../../assets/games/counter-strike-2.jpg";
import dotaImage from "../../../assets/games/dota-2.jpg";

export type GameAvailability = "available" | "coming-soon";

export interface ExploreGame {
  id: string;
  name: string;
  description: string;
  image: string;
  availability: GameAvailability;
}

export const exploreGames: ExploreGame[] = [
  {
    id: "counter-strike-2",
    name: "Counter-Strike 2",
    description:
      "Explore maps, weapons, items, strategies, and everything you need to know about Counter-Strike 2.",
    image: counterStrikeImage,
    availability: "available",
  },
  {
    id: "dota-2",
    name: "Dota 2",
    description:
      "Discover heroes, abilities, items, and strategies. The Dota 2 Wiki is coming soon.",
    image: dotaImage,
    availability: "coming-soon",
  },
];
