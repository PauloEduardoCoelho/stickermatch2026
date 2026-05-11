import type { LucideIcon } from "lucide-react";

export type PageKey = "album" | "scanner" | "trocas" | "colecao" | "configuracoes";
export type ThemeMode = "dark" | "light";
export type StickerKind = "intro" | "escudo" | "time" | "jogador" | "especial";
export type StickerStatus = "tenho" | "faltando" | "repetida" | "favorita";

export type Country = {
  code: string;
  name: string;
  flag: string;
  group: string;
  confederation: string;
  aliases: string[];
  accent: string;
};

export type Sticker = {
  id: string;
  code: string;
  number: number;
  title: string;
  countryCode: string;
  countryName: string;
  kind: StickerKind;
  page: number;
  rarity: "comum" | "brilhante" | "especial";
};

export type InventoryItem = {
  quantity: number;
  favorite: boolean;
  updatedAt: string;
};

export type Inventory = Record<string, InventoryItem>;

export type AlbumStats = {
  total: number;
  owned: number;
  missing: number;
  duplicates: number;
  copies: number;
  favorites: number;
  completion: number;
};

export type ScanCandidate = {
  stickerId: string;
  confidence: number;
  source: string;
};

export type CollectorProfile = {
  id: string;
  name: string;
  city: string;
  avatar: string;
  duplicates: string[];
  wants: string[];
};

export type TradeSuggestion = {
  id: string;
  collector: CollectorProfile;
  youGive: string;
  youReceive: string;
  score: number;
  type: "perfeita" | "boa" | "parcial";
};

export type NavItem = {
  key: PageKey;
  label: string;
  description: string;
  icon: LucideIcon;
};
