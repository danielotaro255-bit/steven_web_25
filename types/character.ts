export interface Song {
  title: string;
  youtube_url: string;
}

export interface Character {
  id: number;
  name: string;
  gem_type: string;
  weapon: string;
  description: string;
  image_url: string;
  gem_color: string;
  gem_emoji: string;
  affiliation: "Crystal Gems" | "Homeworld" | "Independent" | "Other";
  abilities: string[];
  songs_must_listen: Song[];
  created_at: string;
}

export interface Fusion {
  id: number;
  name: string;
  combination: string;
  members: string[];
  description: string;
  image_url: string;
  fusion_color: string;
  fusion_type: "Permanent" | "Situational" | "Unstable" | "Hypothetical";
  abilities: string[];
  sort_order: number;
  created_at: string;
}

export interface Episode {
  id: number;
  season: string;
  episode: string;
  title: string;
  description: string;
  tag: string;
  tag_color: string;
  image_url: string;
  episode_url: string;
  sort_order: number;
  created_at: string;
}

export interface Ability {
  emoji: string;
  name: string;
  character: string;
  characterColor: string;
  description: string;
  image_url?: string;
}